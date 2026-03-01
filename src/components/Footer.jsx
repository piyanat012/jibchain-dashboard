import React from 'react';
import { User, Shield, ExternalLink } from 'lucide-react';

export default function Footer({ storeInfo }) {
    if (!storeInfo) return null;

    const truncatedOwner = `${storeInfo.owner.slice(0, 10)}...${storeInfo.owner.slice(-6)}`;
    const ownerLink = `https://exp.jibchain.net/address/${storeInfo.owner}`;
    const blockLink = `https://exp.jibchain.net/block/${storeInfo.deployedBlock}`;

    return (
        <div className="footer">
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <User size={14} />
                    <span>Store Owner: </span>
                    <a href={ownerLink} target="_blank" rel="noopener noreferrer" className="external-link">
                        {truncatedOwner}
                    </a>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Shield size={14} />
                    <span>Sensor Count: {storeInfo.sensorCount} authorized</span>
                </div>
            </div>
            <div>
                <span>Deployed Block: </span>
                <a href={blockLink} target="_blank" rel="noopener noreferrer" className="external-link">
                    #{storeInfo.deployedBlock.toString()}
                </a>
            </div>
        </div>
    );
}
