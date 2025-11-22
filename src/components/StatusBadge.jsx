import React from 'react';
import { getStatusColors } from '../utils/helpers';

const StatusBadge = ({ status }) => {
    const colors = getStatusColors(status);

    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colors.bg} ${colors.text}`}>
            {colors.label}
        </span>
    );
};

export default StatusBadge;
