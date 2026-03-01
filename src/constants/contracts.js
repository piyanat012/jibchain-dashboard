export const JIBCHAIN = {
    id: 8899,
    name: 'JIBCHAIN L1',
    network: 'jibchain',
    nativeCurrency: {
        decimals: 18,
        name: 'JIB',
        symbol: 'JIB',
    },
    rpcUrls: {
        public: { http: ['https://rpc-l1.jibchain.net'] },
        default: { http: ['https://rpc-l1.jibchain.net'] },
    },
    blockExplorers: {
        default: { name: 'JIBCHAIN Explorer', url: 'https://exp.jibchain.net' },
    },
};

export const FACTORY_ADDRESS = '0x63bB41b79b5aAc6e98C7b35Dcb0fE941b85Ba5Bb';
export const UNIVERSAL_SIGNER = '0xcB0e58b011924e049ce4b4D62298Edf43dFF0BDd';

export const STORES = [
    {
        nickname: 'FloodBoy001',
        address: '0xCd3Ec17ddFDa24f8F97131fa0FDf20e7cbd1A8Bb',
    },
    {
        nickname: 'FloodBoy016',
        address: '0x0994Bc66b2863f8D58C8185b1ed6147895632812',
    }
];

export const FACTORY_ABI = [
    {
        "name": "getStoreInfo",
        "inputs": [{ "name": "store", "type": "address" }],
        "outputs": [
            { "name": "nickname", "type": "string" },
            { "name": "owner", "type": "address" },
            { "name": "authorizedSensorCount", "type": "uint256" },
            { "name": "deployedBlock", "type": "uint128" },
            { "name": "description", "type": "string" }
        ],
        "stateMutability": "view",
        "type": "function"
    }
];

export const STORE_ABI = [
    {
        "name": "getAllFields",
        "outputs": [{
            "components": [
                { "name": "name", "type": "string" },
                { "name": "unit", "type": "string" },
                { "name": "dtype", "type": "string" }
            ],
            "type": "tuple[]"
        }],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "name": "getLatestRecord",
        "inputs": [{ "name": "sensor", "type": "address" }],
        "outputs": [
            { "name": "timestamp", "type": "uint256" },
            { "name": "values", "type": "int256[]" }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "anonymous": false,
        "inputs": [
            { "indexed": true, "name": "sensor", "type": "address" },
            { "indexed": false, "name": "timestamp", "type": "uint256" },
            { "indexed": false, "name": "values", "type": "int256[]" }
        ],
        "name": "RecordStored",
        "type": "event"
    }
];
