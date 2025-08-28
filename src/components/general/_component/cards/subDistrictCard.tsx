// components/SubDistrictCard.tsx
'use client';
import React from 'react';
import Image from 'next/image';
import StatusBadge from '../StatusBadge';
import { Property } from '../types/property';
import { useRouter } from 'next/navigation';
import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import { useAppDispatch, useAppSelector } from '@llh/redux/store';
import { setLastQueryResponse } from '@llh/redux/slices/plot';

interface SubDistrictCardProps {
    property: PlotNameSpace.ISubDistrict;
    slug: string;
}

export default function SubDistrictCard({ property, slug }: SubDistrictCardProps) {
    const router = useRouter();
    const dispatch = useAppDispatch();
    // const { lastResponse} = useAppSelector((state)=> state.plot)
    console.log({ property });
    const handleToSinglePlotDetails = () => {
        dispatch(setLastQueryResponse(property));
        router.push(`/plots/${slug.split(' ').join('-')}/${property.id}`);
    };
    return (
        <div
            className="bg-white cursor-pointer flex rounded-lg shadow-md overflow-hidden w-full max-w-[520px]"
            onClick={handleToSinglePlotDetails}
        >
            <div className="relative  w-full max-w-[190px]">
                <Image
                    src={'/images/property-big.png'}
                    alt={`${property.landUse} property`}
                    fill
                    className="object-cover"
                />
            </div>

            <div className="p-6 w-full  border">
                {/* Title and Status */}
                <div className="flex justify-between flex-col gap-1.5 items-start mb-3">
                    <h3 className="font-bold text-base text-gray-900">
                        {property.landUse}, {property.density}, {property.landPreference}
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
