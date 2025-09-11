'use client';
import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import Image from 'next/image';
import { Trash2 } from 'lucide-react';

interface DistrictCardProps {
    district: PlotNameSpace.IDistrict;
    onClick: () => void;
    onDelete: () => void;
}

export default function DistrictCard({ district, onClick, onDelete }: DistrictCardProps) {
    return (
        <div
            onClick={onClick}
            className="relative bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
        >
            <div className="relative h-48">
                <Image src={'/images/property-big.png'} alt={district.name} fill className="object-cover" />
            </div>
            <div className="flex justify-between pr-4">
                <div className="p-4">
                    <h3 className="font-semibold text-lg text-gray-900">{district.name}</h3>
                    <p className="text-sm text-gray-600">{district.totalSquareMeters.toLocaleString()} Square Metres</p>
                </div>
                {/* Delete button */}
                <button
                    onClick={(e) => {
                        e.stopPropagation(); // prevent navigating
                        onDelete();
                    }}
                    className=" bg-white hidden rounded-full px-5 py-0  hover:bg-gray-100"
                >
                    <Trash2 size={18} className="text-red-600" />
                </button>
            </div>
        </div>
    );
}
