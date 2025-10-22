'use client';

import { GoArrowLeft } from 'react-icons/go';
import { useParams, useRouter } from 'next/navigation';
import VerificationStatus from '@llh/components/general/verification-status';
import TabsNav from '@llh/components/_shared/TabsNav';
import { getInvestor } from '@llh/queries/investor';
import { useQuery } from 'react-query';
import { fetchPlot } from '@llh/queries/plot';
import PropertyCard from '@llh/components/general/_component/cards/PropertyCard';
import { PlotNameSpace } from '@llh/_shared/namespace/plot';

export default function Properties() {
    const router = useRouter();

    const { id } = useParams();
    const { data } = useQuery(['investor', id], () => getInvestor(id as string));
    const { data: plotData } = useQuery(['investor-plots', id], () => fetchPlot(id as string));

    return (
        <div className="">
            <section className="max-w-[1153px] mx-auto min-h-[85px]  px-4 [@media(min-width:680px)]:pl-[45px] sm:pl-[78px]">
                <div
                    onClick={() => {
                        router.push('/investor');
                    }}
                    className=" cursor-pointer  h-[85px] flex items-center gap-4 sm:text-[20px] font-inter font-medium"
                >
                    <GoArrowLeft className="text-[20px] font-bold" />
                    <p className="font-semibold">
                        {data?.firstName} {data?.lastName}
                    </p>
                    <VerificationStatus status={data?.verified ? 'verified' : 'pending'} />
                </div>

                <TabsNav id={id as string} />

                <div className="grid gap-10 mt-5 sm:grid-cols-2">
                    {(plotData || []).map((plot: PlotNameSpace.IAllPurchasedPlot, key: number) => (
                        <PropertyCard key={key} property={plot} />
                    ))}
                </div>
            </section>
        </div>
    );
}
