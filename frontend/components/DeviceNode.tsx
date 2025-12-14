import React, { memo } from 'react';
import { Handle, Position } from 'reactflow';

const DeviceNode = ({ data }: { data: any }) => {
    const { label, role, ip_address, status } = data;

    const isActive = status === 'Active';
    const isOffline = status === 'Offline';

    // CMYK(85,50,0,50) roughly translates to #134080 (Deep Blue)
    // Neon Green: #39ff14
    // Neon Red: #ff073a
    // Neon Amber: #ffbf00

    let borderColor = 'border-gray-500';
    let boxShadow = '';
    let statusColor = 'text-gray-400';
    let animationClass = '';

    if (isActive) {
        borderColor = 'border-[#39ff14]';
        boxShadow = 'shadow-[0_0_10px_#39ff14,0_0_20px_#39ff14]';
        statusColor = 'text-[#39ff14]';
    } else if (isOffline) {
        borderColor = 'border-[#ff073a]';
        boxShadow = 'shadow-[0_0_10px_#ff073a,0_0_20px_#ff073a]';
        statusColor = 'text-[#ff073a]';
        animationClass = 'animate-pulse-fast';
    } else {
        // Maintenance or unknown
        borderColor = 'border-[#ffbf00]';
        boxShadow = 'shadow-[0_0_5px_#ffbf00]';
        statusColor = 'text-[#ffbf00]';
    }

    return (
        <div
            className={`px-4 py-2 rounded-md bg-opacity-20 backdrop-blur-md bg-black border-2 ${borderColor} ${boxShadow} ${animationClass} min-w-[200px]`}
        >
            <Handle type="target" position={Position.Top} className="!bg-transparent !border-0" />

            <div className="flex flex-col">
                <div className="font-mono text-xs text-gray-300 mb-1 opacity-80">{role.toUpperCase()}</div>
                <div className="font-mono text-sm font-bold text-white mb-1 truncate" title={label}>
                    {label}
                </div>
                <div className={`font-mono text-xs ${statusColor} flex justify-between items-center`}>
                    <span>{ip_address}</span>
                    <span>[{status.toUpperCase()}]</span>
                </div>
            </div>

            <Handle type="source" position={Position.Bottom} className="!bg-transparent !border-0" />
        </div>
    );
};

export default memo(DeviceNode);
