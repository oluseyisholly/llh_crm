'use client';
import Image from 'next/image';
import { GoArrowLeft } from 'react-icons/go';
import { useState } from 'react';
import Link from 'next/link';
import PropertyDetails from '@llh/components/general/property-details';
import Payment from '@llh/components/plot/payment';
import { useSearchParams } from 'next/navigation';
import Transactions from '@llh/components/general/transactions';

type Viewing = 'Property' | 'Payment' | 'Transactions';
type PropertyInfo = {
    district: string;
    density: string;
    landUse: string;
    preference: string;
    squareMeter: string;
};

export default function Page() {
    const [isViewing, setViewing] = useState<Viewing>('Property');

    const searchParams = useSearchParams();
    const district = searchParams.get('district') || 'district';
    const density = searchParams.get('density') || 'density';
    const landuse = searchParams.get('landuse') || 'landuse';
    const preference = searchParams.get('preference') || 'preference';
    const squaremeter = searchParams.get('squaremeter') || 'sqm';

    return (
        <div>
            <Link href="/investor/properties" className="flex items-center gap-5">
                <GoArrowLeft className="text-[20px] font-bold" />
                <div>
                    <p className="text-[20px] font-medium">{district}</p>
                    <p className="text-[rgba(82,89,100,1)] text-[12px]">
                        {landuse}, {density}, {preference}, {squaremeter}
                    </p>
                </div>
            </Link>

            <Image src={'/images/property-big.png'} width={995} height={360} alt="" className="my-6" />

            <section className="grid text-center sm:grid-cols-[1fr_1fr_1fr]">
                <div
                    onClick={() => {
                        setViewing('Property');
                    }}
                    className={`${
                        isViewing === 'Property'
                            ? 'text-[rgba(0,128,128,1)] border-b-2 border-[rgba(0,128,128,1)]'
                            : 'text-black border-none'
                    } pb-3 font-semibold cursor-pointer hover:opacity-70`}
                >
                    Property Details
                </div>
                <div
                    onClick={() => setViewing('Payment')}
                    className={`${
                        isViewing === 'Payment'
                            ? 'text-[rgba(0,128,128,1)] border-b-2 border-[rgba(0,128,128,1)]'
                            : 'text-black border-none'
                    } pb-3 font-semibold cursor-pointer hover:opacity-70`}
                >
                    Payment
                </div>
                <div
                    onClick={() => setViewing('Transactions')}
                    className={`${
                        isViewing === 'Transactions'
                            ? 'text-[rgba(0,128,128,1)] border-b-2 border-[rgba(0,128,128,1)]'
                            : 'text-black border-none'
                    } pb-3 font-semibold cursor-pointer hover:opacity-70`}
                >
                    Transactions
                </div>
            </section>

            {/* {isViewing === "Property" && <PropertyDetails />}
      {isViewing === "Payment" && <Payment />}
      {isViewing === "Transactions" && <Transactions />} */}
        </div>
    );
}
