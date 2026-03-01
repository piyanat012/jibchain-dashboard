import React, { useMemo } from 'react';
import { processValue, formatFieldName } from '../utils/data-processing';

export default function DataTable({ fields, latestData, historicalData }) {
    const stats = useMemo(() => {
        if (!fields || !latestData) return [];

        return fields.map((field, index) => {
            // Find historical values for this field index
            const histValues = historicalData
                .map(h => h.values[index])
                .filter(v => v !== undefined && v !== null);

            const min = histValues.length > 0 ? Math.min(...histValues) : latestData.values[index];
            const max = histValues.length > 0 ? Math.max(...histValues) : latestData.values[index];

            let displayName = formatFieldName(field.name);

            // Special handling for Water Depth sample count
            if (field.name.toLowerCase().includes('water_depth') && !field.name.includes('count')) {
                // Find the count field index
                const countIndex = fields.findIndex(f => f.name.toLowerCase().includes('water_depth_count'));
                if (countIndex >= 0) {
                    const sampleCount = latestData.values[countIndex];
                    displayName = `Water Depth (${sampleCount} samples)`;
                }
            }

            // Skip count fields in the main display table as they are embedded
            if (field.name.toLowerCase().includes('count')) return null;

            return {
                name: displayName,
                current: processValue(latestData.values[index], field.unit),
                min: processValue(min, field.unit),
                max: processValue(max, field.unit),
            };
        }).filter(Boolean);
    }, [fields, latestData, historicalData]);

    return (
        <div className="card data-table-container">
            <table>
                <thead>
                    <tr>
                        <th>Metric</th>
                        <th>Current</th>
                        <th>Min</th>
                        <th>Max</th>
                    </tr>
                </thead>
                <tbody>
                    {stats.map((row, idx) => (
                        <tr key={idx}>
                            <td style={{ fontWeight: '600' }}>{row.name}</td>
                            <td>{row.current}</td>
                            <td>{row.min}</td>
                            <td>{row.max}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
