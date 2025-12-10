'use client';
import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import { useAppSelector } from '@llh/redux/store';
import { actionKeys, findAction, ModuleKeys } from '@llh/utils/permissions';
import { Trash2 } from 'lucide-react';
import Image from 'next/image';

interface DistrictCardProps {
    district: PlotNameSpace.IDistrict;
    onClick: () => void;
    onDelete: () => void;
}

export default function DistrictCard({ district, onClick, onDelete }: DistrictCardProps) {
    const permissionData = useAppSelector((state) => state.permission);
    const canDeleteAdmin = findAction(ModuleKeys.plot, actionKeys.canDelete, permissionData);
    const isInactive = String((district as any)?.status || '').toLowerCase() === 'inactive';
    return (
        <div
            onClick={onClick}
            className={`relative bg-white rounded-lg shadow-md overflow-hidden ${
                isInactive ? 'cursor-not-allowed opacity-60 ' : ' hover:shadow-lg'
            } transition-shadow cursor-pointer`}
        >
            <div className="relative h-48">
                <Image
                    src={district?.images?.[0] ?? '/images/property-big.png'}
                    alt={district.name}
                    fill
                    className={`object-cover ${isInactive ? 'grayscale' : ''}`}
                />
            </div>
            <div className="flex justify-between pr-4">
                <div className="p-4">
                    <h3 className="font-semibold text-md text-gray-900">{district.phase}</h3>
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
                    {canDeleteAdmin && <Trash2 size={18} className="text-red-600" />}
                </button>
            </div>
        </div>
    );
}
