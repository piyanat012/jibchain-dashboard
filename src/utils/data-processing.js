export function processValue(value, unit) {
    if (value === undefined || value === null) return 'N/A';

    const baseUnit = unit.replace(/ x\d+/, '');
    const numValue = Number(value);

    if (unit.includes('x10000')) {
        // CRITICAL: Divide by 10000
        return (numValue / 10000).toFixed(4) + ' ' + baseUnit;
    }

    if (unit.includes('x1000')) {
        return (numValue / 1000).toFixed(3) + ' ' + baseUnit;
    }

    if (unit.includes('x100')) {
        return (numValue / 100).toFixed(3) + ' ' + baseUnit;
    }

    return value + ' ' + unit;
}

export function formatRawValue(value, unit) {
    if (value === undefined || value === null) return 0;
    const numValue = Number(value);
    if (unit.includes('x10000')) return numValue / 10000;
    if (unit.includes('x1000')) return numValue / 1000;
    if (unit.includes('x100')) return numValue / 100;
    return numValue;
}

export function formatFieldName(fieldName) {
    if (!fieldName) return '';

    // Custom logic for count fields as per requirements
    if (fieldName.toLowerCase().includes('water_depth_count')) {
        return 'Water Depth'; // The "(X samples)" part will be added in Component
    }

    return fieldName
        .split('_')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
}

export function smoothData(data, key, windowSize = 3) {
    if (!data || data.length === 0) return [];
    if (windowSize <= 1) return data;

    return data.map((point, index, array) => {
        const start = Math.max(0, index - Math.floor(windowSize / 2));
        const end = Math.min(array.length, index + Math.ceil(windowSize / 2));
        const window = array.slice(start, end);
        const sum = window.reduce((acc, p) => acc + (p[key] || 0), 0);
        const avg = sum / window.length;

        return {
            ...point,
            [`${key}Smoothed`]: avg,
        };
    });
}

export function groupByInterval(events, intervalMs = 1800000) { // 30 min default
    if (!events || events.length === 0) return [];

    const groups = {};

    events.forEach(event => {
        const roundedTime = Math.floor(event.timestamp / intervalMs) * intervalMs;
        if (!groups[roundedTime]) {
            groups[roundedTime] = [];
        }
        groups[roundedTime].push(event);
    });

    return Object.keys(groups).sort().map(time => {
        const timeNum = Number(time);
        const groupItems = groups[time];

        // Average or sample the values for the group
        const result = {
            timestamp: timeNum,
            count: groupItems.length,
        };

        // Add logic to average specific keys if needed
        return result;
    });
}
