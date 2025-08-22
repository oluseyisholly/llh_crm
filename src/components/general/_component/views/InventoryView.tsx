'use client';
import React, { useState } from 'react';
import { District, Filters } from '../types/property';
import DistrictCard from '../cards/DistrictCard';
import { useRouter } from 'next/navigation';

interface InventoryViewProps {
    districts: District[];
    filters: Filters;
    onFilterChange: (key: keyof Filters, value: string) => void;
    selectedDistrict?: District | null;
}

export default function InventoryView({ districts, filters, onFilterChange }: InventoryViewProps) {
    const router = useRouter();
    const onDistrictClick = (district: District) => {
        router.push(`/plots/${district.name.split(' ').join('-')}`);
    };
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900">Districts</h2>
                <select
                    value={filters.phase}
                    onChange={(e) => onFilterChange('phase', e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                    <option value="">Phase 1</option>
                    <option value="Phase 1">Phase 1</option>
                    <option value="Phase 2">Phase 2</option>
                    <option value="Phase 3">Phase 3</option>
                </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {districts.map((district) => (
                    <DistrictCard key={district.id} district={district} onClick={() => onDistrictClick(district)} />
                ))}
            </div>
        </div>
    );
}
