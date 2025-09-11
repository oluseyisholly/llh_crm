'use client';

import Image from 'next/image';
import { GoArrowLeft } from 'react-icons/go';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import VerificationStatus from '@llh/components/general/verification-status';
import TabsNav from '@llh/components/_shared/TabsNav';
import InvestorStatus from '@llh/components/investor/investor-status';
import { getInvestor } from '@llh/queries/investor';
import { useQuery } from 'react-query';
import { fetchPlot } from '@llh/queries/plot';
import { IPurchasedPlot } from '@llh/types/types';

export default function Properties() {
    const router = useRouter();

    const { id } = useParams();
    const { data } = useQuery(['investor', id], () => getInvestor(id as string));
    const { data: plotData } = useQuery<IPurchasedPlot[]>(['investor-plots', id], () => fetchPlot(id as string));

    console.log(plotData);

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
                    {[].map((property: any) => (
                        <Link href={`/investor/properties/${property.id}`} key={property.id}>
                            <div className="flex bg-white rounded-[5px] max-w-[490px]  ">
                                <Image src={property.image} width={200} height={194} alt="" />
                                <div className="flex-1 px-2 max-w-[290px] text-nowrap ">
                                    <div className=" flex flex-col h-full justify-between  [@media(min-width:1000px)]:p-2 [@media(min-width:1000px)]:py-4 p-1">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <div className="text-[16px] font-semibold [@media(min-width:680px)]:text-[14px]">
                                                    {property.mainAddress}
                                                </div>
                                                <div className="text-[10px] ">{property.subAddress}</div>
                                            </div>
                                            <div>
                                                <div className="text-[12px] font-semibold">{property.plot}</div>
                                                <div className="text-[14px] font-semibold [@media(min-width:680px)]:text-[12px]">
                                                    {property.size}
                                                </div>
                                            </div>
                                        </div>
                                        {/* row2 payment */}
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-[12px] text-light-text">Status</p>
                                                <InvestorStatus paymentStatus={property.status} />
                                            </div>
                                            <div className="flex flex-col">
                                                <p className="text-[12px] text-light-text">Outstanding Payment</p>
                                                <p className="text-[12px] font-medium self-end">
                                                    {property.outstanding}
                                                </p>
                                            </div>
                                        </div>
                                        {/* row3  */}
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-[12px]  text-light-text">Next Payment Due</p>
                                                <p className="text-[12px] font-medium">{property.dueDate}</p>
                                            </div>
                                            <div className="flex flex-col">
                                                <p className="text-[12px] text-light-text">Reclamation Starts</p>
                                                <p className="text-[12px] font-medium self-end">{property.startDate}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
}
