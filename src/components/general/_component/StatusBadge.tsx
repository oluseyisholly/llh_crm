'use client';
import React from 'react';

interface StatusBadgeProps {
    status: string;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'available':
                return 'bg-green-100 text-green-800';
            case 'paid-fully':
                return 'bg-blue-100 text-blue-800';
            case 'default':
                return 'bg-orange-100 text-orange-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <span
            className={`inline-flex items-center !px-2.5 !py-0.5 rounded-full text-xs font-medium ${getStatusStyle(
                status
            )}`}
        >
            {status === 'paid-fully' ? 'Paid Fully' : status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
    );
}
