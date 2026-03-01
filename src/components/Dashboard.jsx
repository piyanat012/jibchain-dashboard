import React, { useState, useEffect } from 'react';
import Header from './Header';
import SensorChart from './SensorChart';
import DataTable from './DataTable';
import Footer from './Footer';
import { useSensorData } from '../hooks/useSensorData';
import { STORES } from '../constants/contracts';
import { format } from 'date-fns';

export default function Dashboard() {
    const [selectedStore, setSelectedStore] = useState(STORES[1].address); // FloodBoy016 default as per example
    const { storeInfo, fields, latestData, historicalData, currentBlock, loading, error } = useSensorData(selectedStore);

    const lastUpdated = latestData ? format(latestData.timestamp, 'p') : 'N/A';
    const fullLastUpdated = latestData ? format(latestData.timestamp, 'Pp') : 'N/A';

    const waterDepthIndex = fields.findIndex(f =>
        f.name.toLowerCase().includes('water_depth') && !f.name.includes('count') && !f.name.includes('min') && !f.name.includes('max')
    );

    const batteryVoltageIndex = fields.findIndex(f =>
        f.name.toLowerCase().includes('battery_voltage') && !f.name.includes('min') && !f.name.includes('max')
    );

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p className="font-outfit" style={{ color: 'var(--text-muted)' }}>Fetching Blockchain Data...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                <h2 style={{ color: '#ef4444', marginBottom: '1rem' }}>Connection Error</h2>
                <p style={{ color: 'var(--text-muted)' }}>{error}</p>
                <button
                    className="toggle-btn"
                    style={{ marginTop: '1.5rem' }}
                    onClick={() => window.location.reload()}
                >
                    Retry Connection
                </button>
            </div>
        );
    }

    return (
        <div className="dashboard-container">
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                {STORES.map(store => (
                    <button
                        key={store.address}
                        className={`toggle-btn ${selectedStore === store.address ? 'active-blue' : ''}`}
                        onClick={() => setSelectedStore(store.address)}
                    >
                        {store.nickname}
                    </button>
                ))}
            </div>

            <Header
                storeInfo={storeInfo}
                currentBlock={currentBlock}
                lastUpdated={lastUpdated}
                storeAddress={selectedStore}
            />

            <SensorChart
                data={historicalData}
                waterDepthIndex={waterDepthIndex}
                batteryVoltageIndex={batteryVoltageIndex}
                fields={fields}
            />

            <DataTable
                fields={fields}
                latestData={latestData}
                historicalData={historicalData}
            />

            <Footer storeInfo={storeInfo} />

            <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '0.5rem' }}>
                Last Updated: {fullLastUpdated}
            </div>
        </div>
    );
}
