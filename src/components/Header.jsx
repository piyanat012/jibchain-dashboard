import React from 'react';
import { ExternalLink, Clock, Database } from 'lucide-react';

export default function Header({ storeInfo, currentBlock, lastUpdated, storeAddress }) {
    if (!storeInfo) return null;

    const truncatedAddress = `${storeAddress.slice(0, 10)}...${storeAddress.slice(-6)}`;
    const explorerUrl = `https://exp.jibchain.net/address/${storeAddress}`;

    return (
        <div className="card header-section">
            <div className="header-top">
                <div className="title-group">
                    <h1 className="nickname">{storeInfo.nickname}</h1>
                    <p className="description">{storeInfo.description}</p>
                </div>
                <div className="status-badge">
                    <div className="status-dot"></div>
                    <span>Current Block: {currentBlock.toString()}</span>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1rem', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                    <Clock size={16} />
                    <span>Last Updated: {lastUpdated}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                    <Database size={16} />
                    <a href={explorerUrl} target="_blank" rel="noopener noreferrer" className="external-link">
                        {truncatedAddress}
                        <ExternalLink size={14} />
                    </a>
                </div>
            </div>
        </div>
    );
}
