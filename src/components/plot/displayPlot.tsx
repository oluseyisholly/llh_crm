'use client';

import Image from 'next/image';
import { useState } from 'react';
import PropertyDetails from '@llh/components/general/property-details';
import Transactions from '@llh/components/general/transactions';
import Payment from '@llh/components/general/payment';
import InvestorTable from '@llh/components/investor/table/investor-table';
import Offers from '@llh/components/general/offers';

type View = 'Property Details' | 'Transactions' | 'Payment' | 'Investors' | 'Offers';

export default function DisplayPlot({ src }: { src: string }) {
    const [isViewing, setViewing] = useState<View>('Property Details');

    return (
        <div>
            <div className="mt-9 relative">
                {/* edit plot button */}
                <button
                    className=" bg-white h-[40px] px-5 text-[rgba(0,128,128,1)] text-[16px] rounded-[8px] hover:opacity-80 cursor-pointer absolute top-5 right-10"
                    type="submit"
                    onClick={() => {}}
                >
                    Edit Plots
                </button>
                <Image src={src} alt="" width={1000} height={360} className="" />
            </div>

            <section className="grid text-center sm:grid-cols-[repeat(5,1fr)] mt-4">
                {/* PROPERTY DETAILS */}
                <div
                    onClick={() => {
                        setViewing('Property Details');
                    }}
                    className={`${
                        isViewing === 'Property Details'
                            ? 'text-[rgba(0,128,128,1)] border-b-2 border-[rgba(0,128,128,1)]'
                            : 'text-black border-none'
                    } pb-2 font-semibold cursor-pointer hover:opacity-70`}
                >
                    Property Details
                </div>

                {/* TRANSACTIOSN */}
                <div
                    onClick={() => setViewing('Transactions')}
                    className={`${
                        isViewing === 'Transactions'
                            ? 'text-[rgba(0,128,128,1)] border-b-2 border-[rgba(0,128,128,1)]'
                            : 'text-black border-none'
                    } pb-2 font-semibold cursor-pointer hover:opacity-70`}
                >
                    Transactions
                </div>

                {/* PAYMENTS */}
                <div
                    onClick={() => setViewing('Payment')}
                    className={`${
                        isViewing === 'Payment'
                            ? 'text-[rgba(0,128,128,1)] border-b-2 border-[rgba(0,128,128,1)]'
                            : 'text-black border-none'
                    } pb-2 font-semibold cursor-pointer hover:opacity-70`}
                >
                    Payment
                </div>

                {/* INVESTORS */}
                <div
                    onClick={() => setViewing('Investors')}
                    className={`${
                        isViewing === 'Investors'
                            ? 'text-[rgba(0,128,128,1)] border-b-2 border-[rgba(0,128,128,1)]'
                            : 'text-black border-none'
                    } pb-2 font-semibold cursor-pointer hover:opacity-70`}
                >
                    Investors
                </div>

                {/* OFFERS */}
                <div
                    onClick={() => setViewing('Offers')}
                    className={`${
                        isViewing === 'Offers'
                            ? 'text-[rgba(0,128,128,1)] border-b-2 border-[rgba(0,128,128,1)]'
                            : 'text-black border-none'
                    } pb-2 font-semibold cursor-pointer hover:opacity-70`}
                >
                    Offers
                </div>
            </section>

            {isViewing === 'Property Details' && <PropertyDetails />}
            {isViewing === 'Payment' && <Payment />}
            {isViewing === 'Transactions' && <Transactions />}
            {isViewing === 'Investors' && <InvestorTable />}
            {isViewing === 'Offers' && <Offers />}
        </div>
    );
}

const tabs: View[] = ['Property Details', 'Transactions', 'Payment', 'Investors', 'Offers'];
