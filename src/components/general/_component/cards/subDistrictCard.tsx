// components/SubDistrictCard.tsx
'use client';
import React from 'react';
import Image from 'next/image';
import StatusBadge from '../StatusBadge';
import { Property } from '../types/property';
import { useRouter } from 'next/navigation';

interface SubDistrictCardProps {
    property: Property;
    slug: string;
}

export default function SubDistrictCard({ property, slug }: SubDistrictCardProps) {
    const router = useRouter();
    const handleToSinglePlotDetails = () => {
        router.push(`/plots/${slug.split(' ').join('-')}/${property.id}`);
    };
    return (
        <div
            className="bg-white cursor-pointer flex rounded-lg shadow-md overflow-hidden w-full max-w-[520px]"
            onClick={handleToSinglePlotDetails}
        >
            <div className="relative  w-full max-w-[190px]">
                <Image src={property.image} alt={`${property.landUse} property`} fill className="object-cover" />
            </div>

            <div className="p-6 w-full  border">
                {/* Title and Status */}
                <div className="flex justify-between flex-col gap-1.5 items-start mb-3">
                    <h3 className="font-bold text-base text-gray-900">
                        {property.landUse}, {property.density}, {property.preference}
                    </h3>
                    <StatusBadge status={property.status} />
                </div>

                {/* Property Details Grid */}
                <div className="grid grid-cols-2 gap-y-20 gap-x-4 text-base">
                    {/* Left Column */}
                    <div className="space-y-2">
                        <div className="py-[15px]">
                            <p className="text-gray-500">Total sqm</p>
                            <p className="font-medium text-gray-900">{property.totalSqm.toLocaleString()}</p>
                        </div>

                        <div>
                            <p className="text-gray-500">Sold Plot</p>
                            <p className="font-medium text-gray-900">{property.soldPlots}</p>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-2">
                        <div className="py-[15px]">
                            <p className="text-gray-500">Price per sqm</p>
                            <p className="font-medium text-gray-900">₦{property.pricePerSqm.toLocaleString()}.00</p>
                        </div>

                        <div>
                            <p className="text-gray-500">Available sqm</p>
                            <p className="font-medium text-gray-900">{property.availableSqm.toLocaleString()}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
