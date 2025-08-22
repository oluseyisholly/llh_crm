'use client';
import React from 'react';
import Image from 'next/image';
import { District } from '../types/property';

interface DistrictCardProps {
    district: District;
    onClick: () => void;
}

export default function DistrictCard({ district, onClick }: DistrictCardProps) {
    return (
        <div
            onClick={onClick}
            className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
        >
            <div className="relative h-48">
                <Image src={district.image} alt={district.name} fill className="object-cover" />
            </div>
            <div className="p-4">
                <h3 className="font-semibold text-lg text-gray-900">{district.name}</h3>
                <p className="text-sm text-gray-600">
                    {district.totalPlots},{district.totalSqm} Square Metre
                </p>
            </div>
        </div>
    );
}
