'use client';

import Image from 'next/image';
import { useState } from 'react';
import PropertyDetails from '@llh/components/general/property-details';
import Transactions from '@llh/components/general/transactions';
import Payment from '@llh/components/general/payment';
import InvestorTable from '@llh/components/investor/investor-table';
import Offers from '@llh/components/general/offers';
import { tap } from 'node:test/reporters';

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

            <section className="grid  text-center grid-cols-2    sm:gap-x-4 sm:grid-cols-[repeat(3,1fr)] gap-y-2 md:grid-cols-[repeat(5,1fr)] mt-[32px] mb-[24px] ">
                {tabs.map((el, i) => (
                    <div
                        onClick={() => {
                            setViewing(el);
                        }}
                        className={` ${
                            isViewing === el
                                ? 'text-[rgba(0,128,128,1)] border-b-2 border-[#008080] bg-[#5affff1f]'
                                : 'text-[#909296] border-none'
                        } pb-2 font-semibold cursor-pointer hover:opacity-70`}
                        key={i}
                    >
                        {el}
                    </div>
                ))}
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
