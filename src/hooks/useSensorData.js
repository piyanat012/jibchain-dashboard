import { useState, useEffect, useMemo } from 'react';
import { createPublicClient, http, parseAbiItem } from 'viem';
import { JIBCHAIN, FACTORY_ADDRESS, FACTORY_ABI, STORE_ABI, UNIVERSAL_SIGNER } from '../constants/contracts';
import { formatRawValue } from '../utils/data-processing';

const client = createPublicClient({
    chain: JIBCHAIN,
    transport: http(),
});

export function useSensorData(storeAddress) {
    const [storeInfo, setStoreInfo] = useState(null);
    const [fields, setFields] = useState([]);
    const [latestData, setLatestData] = useState(null);
    const [historicalData, setHistoricalData] = useState([]);
    const [currentBlock, setCurrentBlock] = useState(0n);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!storeAddress) return;

        async function fetchData() {
            setLoading(true);
            setError(null);
            try {
                // 1. Get current block
                const blockNumber = await client.getBlockNumber();
                setCurrentBlock(blockNumber);

                // 2. Get store info from factory
                const info = await client.readContract({
                    address: FACTORY_ADDRESS,
                    abi: FACTORY_ABI,
                    functionName: 'getStoreInfo',
                    args: [storeAddress],
                });

                setStoreInfo({
                    nickname: info[0],
                    owner: info[1],
                    sensorCount: Number(info[2]),
                    deployedBlock: BigInt(info[3]),
                    description: info[4],
                });

                // 3. Get fields
                const allFields = await client.readContract({
                    address: storeAddress,
                    abi: STORE_ABI,
                    functionName: 'getAllFields',
                });
                setFields(allFields);

                // 4. Get latest record
                const latest = await client.readContract({
                    address: storeAddress,
                    abi: STORE_ABI,
                    functionName: 'getLatestRecord',
                    args: [UNIVERSAL_SIGNER],
                });

                setLatestData({
                    timestamp: Number(latest[0]) * 1000,
                    values: latest[1].map(v => Number(v)),
                });

                // 5. Get historical events (last 24h ~ 28800 blocks)
                const fromBlock = blockNumber - 28800n > 0n ? blockNumber - 28800n : 0n;
                const events = await fetchEventsInChunks(storeAddress, fromBlock, blockNumber);

                const processedEvents = events.map(event => ({
                    timestamp: Number(event.args.timestamp) * 1000,
                    values: event.args.values.map(v => Number(v)),
                    blockNumber: event.blockNumber,
                })).sort((a, b) => a.timestamp - b.timestamp);

                setHistoricalData(processedEvents);
            } catch (err) {
                console.error('Fetch error:', err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, [storeAddress]);

    return { storeInfo, fields, latestData, historicalData, currentBlock, loading, error };
}

async function fetchEventsInChunks(address, fromBlock, toBlock) {
    const CHUNK_SIZE = 2000n;
    let allEvents = [];
    let currentFrom = fromBlock;

    while (currentFrom <= toBlock) {
        let currentTo = currentFrom + CHUNK_SIZE;
        if (currentTo > toBlock) currentTo = toBlock;

        try {
            const chunk = await client.getContractEvents({
                address,
                abi: STORE_ABI,
                eventName: 'RecordStored',
                fromBlock: currentFrom,
                toBlock: currentTo,
                args: { sensor: UNIVERSAL_SIGNER }
            });
            allEvents = [...allEvents, ...chunk];
        } catch (err) {
            console.warn(`Failed to fetch chunk ${currentFrom}-${currentTo}:`, err);
        }

        currentFrom = currentTo + 1n;
    }

    return allEvents;
}
