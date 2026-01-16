'use client';
import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import { formatCurrency, formatDateShort } from '@packages/utils/dateFormater';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import StatusBadge from '../StatusBadge';

interface PropertyCardProps {
    property: PlotNameSpace.IAllPurchasedPlot;
}

export default function PropertyCard({ property }: PropertyCardProps) {
    const router = useRouter();
    // const dispatch = useAppDispatch();
    // const { lastResponse} = useAppSelector((state)=> state.plot)
    console.log({ property });
    const handleToSinglePlotDetails = () => {
        // dispatch(setLastQueryResponse(property));
        router.push(`/plots/Property/${property.plotId}`);
    };
    return (
        <div
            onClick={handleToSinglePlotDetails}
            className="flex bg-white rounded-2xl shadow-sm border gap-4 max-w-lg cursor-pointer"
        >
            {/* Image */}
            <div className="relative w-40  flex-shrink-0 rounded-bl-xl overflow-hidden">
                <Image src={property?.images[0] ?? '/images/property-big.png'} alt={property.landUse} fill className="object-cover" />
            </div>

            {/* Content */}
            <div className="flex flex-col justify-between flex-1 text-sm p-4">
                <div>
                    {/* Header */}
                    <div className="flex justify-between items-center">
                        <div>
                            <h2 className="text-lg font-semibold">{property.district}</h2>
                            <p className="text-gray-500 text-xs">
                                {`${property.landUse}, ${property.density}, ${property.preference}`}
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="font-medium text-xs">{property.plotSize} plots</p>
                            <p className="font-semibold">{property?.sizeSqm?.toLocaleString()}sqm</p>
                        </div>
                    </div>

                    {/* Status & Outstanding */}
                    <div className="flex justify-between items-center my-6">
                        <div className="">
                            <p className="text-gray-500 text-xs">Status</p>
                            <StatusBadge status={property.status} />
                        </div>
                        <div className="text-right">
                            <p className="text-gray-500 text-xs">Outstanding Payment</p>
                            <p className="font-semibold">{formatCurrency(property.outstanding as number)}</p>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex justify-between items-center text-xs">
                    <div>
                        <p className="text-gray-500">Next Payment Due</p>
                        <p className="font-semibold">
                            {property.nextPaymentDue 
                                ? formatDateShort(property.nextPaymentDue as string)
                                : 'N/A'}
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-gray-500">Investor</p>
                        <p className="font-semibold">{property.investorName}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
