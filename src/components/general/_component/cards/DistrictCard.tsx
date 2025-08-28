'use client';
import React from 'react';
import Image from 'next/image';
import { District } from '../types/property';
import { PlotNameSpace } from '@llh/_shared/namespace/plot';

interface DistrictCardProps {
    district: PlotNameSpace.IDistrict;
    onClick: () => void;
}

export default function DistrictCard({ district, onClick }: DistrictCardProps) {
    return (
        <div
            onClick={onClick}
            className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
        >
            <div className="relative h-48">
                <Image src={'/images/property-big.png'} alt={district.name} fill className="object-cover" />
            </div>
            <div className="p-4">
                <h3 className="font-semibold text-lg text-gray-900">{district.name}</h3>
                <p className="text-sm text-gray-600">{district.totalSquareMeters.toLocaleString()} Square Metre</p>
            </div>
        </div>
    );
}
