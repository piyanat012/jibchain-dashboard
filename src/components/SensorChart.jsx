import React, { useState, useMemo } from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { format } from 'date-fns';
import { smoothData } from '../utils/data-processing';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

export default function SensorChart({ data, waterDepthIndex, batteryVoltageIndex, fields }) {
    const [view, setView] = useState('waterDepth'); // 'waterDepth' | 'batteryVoltage'

    const chartData = useMemo(() => {
        if (!data || data.length === 0) return null;

        const index = view === 'waterDepth' ? waterDepthIndex : batteryVoltageIndex;
        const unit = fields[index]?.unit || '';
        const divisor = unit.includes('x10000') ? 10000 : unit.includes('x100') ? 100 : 1;

        const rawPoints = data.map(d => ({
            x: d.timestamp,
            y: d.values[index] / divisor
        }));

        // Apply smoothing
        const smoothedPoints = smoothData(rawPoints, 'y', 5);

        return {
            labels: data.map(d => format(d.timestamp, 'HH:mm')),
            datasets: [
                {
                    label: view === 'waterDepth' ? 'Water Depth (m)' : 'Battery Voltage (V)',
                    data: smoothedPoints.map(p => p.ySmoothed),
                    borderColor: view === 'waterDepth' ? '#3B82F6' : '#10B981',
                    backgroundColor: view === 'waterDepth' ? 'rgba(59, 130, 246, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                    fill: true,
                    tension: 0.4,
                    pointRadius: 2,
                    pointHoverRadius: 6,
                },
            ],
        };
    }, [data, view, waterDepthIndex, batteryVoltageIndex, fields]);

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
            },
            tooltip: {
                mode: 'index',
                intersect: false,
                callbacks: {
                    label: (context) => {
                        const val = context.parsed.y.toFixed(4);
                        return `${val} ${view === 'waterDepth' ? 'm' : 'V'}`;
                    }
                }
            },
            title: {
                display: true,
                text: view === 'waterDepth' ? 'Water Depth Over Time' : 'Battery Voltage Over Time',
                align: 'start',
                font: {
                    size: 16,
                    weight: '600',
                    family: 'Outfit'
                },
                padding: { bottom: 20 }
            }
        },
        scales: {
            y: {
                beginAtZero: false,
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)',
                },
                ticks: {
                    font: { size: 11 }
                }
            },
            x: {
                grid: {
                    display: false,
                },
                ticks: {
                    maxRotation: 0,
                    autoSkip: true,
                    maxTicksLimit: 8,
                    font: { size: 11 }
                }
            }
        },
        interaction: {
            mode: 'nearest',
            axis: 'x',
            intersect: false
        }
    };

    if (!data || data.length === 0) {
        return (
            <div className="card" style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <p className="text-muted">No historical data available</p>
            </div>
        );
    }

    return (
        <div className="card chart-section">
            <div className="chart-controls">
                <button
                    className={`toggle-btn ${view === 'waterDepth' ? 'active-blue' : ''}`}
                    onClick={() => setView('waterDepth')}
                >
                    Water Depth
                </button>
                <button
                    className={`toggle-btn ${view === 'batteryVoltage' ? 'active-green' : ''}`}
                    onClick={() => setView('batteryVoltage')}
                >
                    Battery Voltage
                </button>
            </div>
            <div style={{ height: '350px' }}>
                {chartData && <Line data={chartData} options={options} />}
            </div>
        </div>
    );
}
