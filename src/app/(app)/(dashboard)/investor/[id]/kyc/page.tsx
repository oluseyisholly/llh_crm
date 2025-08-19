'use client';
import { GoArrowLeft } from 'react-icons/go';
import { useState } from 'react';
import Form from 'next/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@packages/select';
import { Label } from '@radix-ui/react-dropdown-menu';
import { useParams, useRouter } from 'next/navigation';
import VerificationStatus from '@llh/components/general/verification-status';
import TabsNav from '@llh/components/_shared/TabsNav';
import { useInvestor } from '@llh/hooks';
import { get } from 'lodash';

type kyc = {
    status: 'unverified' | 'verified' | 'pending';
    bvn: number;
    nin: number;
    photoUrl?: string;
    firstDocument?: undefined;
    secondDocument?: undefined;
    nextOfKin: string;
    address: string;
    relation: string;
};

type VerificationStatus = 'Approve' | 'Pending' | 'Decline';

// const verificationInfo: kyc = {};

export default function Kyc() {
    const [verificationStatus, setVerification] = useState<VerificationStatus | string>('Approve');
    const handleChange = (value: string) => {
        setVerification(value);
    };

    const router = useRouter();
    const { id } = useParams();
    const status = 'unverified';
    const profileName = 'Olu Martins';

    const { getInvestorKycData, getInvestorKycLoading: isKycLoading } = useInvestor({
        id: id as string,
        callInvestorKyc: true
    });
    const { data } = getInvestorKycData || {};
    console.log('getInvestorData::', data);

    return (
        <div className="">
            <section className="max-w-[1153px] mx-auto min-h-[85px]  px-4 [@media(min-width:680px)]:pl-[45px] sm:pl-[78px]">
                <div
                    onClick={() => {
                        router.push('/investor');
                    }}
                    className=" h-[85px] flex items-center gap-4 sm:text-[20px] font-inter font-medium cursor-pointer "
                >
                    <GoArrowLeft className="text-[20px] font-bold" />
                    <p className="font-semibold">{profileName}</p>
                    <VerificationStatus status={status} />
                </div>
                
                <TabsNav id={id as string} />
                
                <div className="grid grid-cols-1 gap-10 mt-3 sm:grid-cols-[1fr_auto]">
                    <section className="grid grid-cols-1 gap-10 sm:grid-cols-2">
                        <div className="*:text-[16px]">
                            <p>Status</p>
                            <VerificationStatus status={status} />
                        </div>

                        <div className="*:text-[16px]">
                            <p>BVN</p>
                            <p>********9112</p>
                        </div>

                        <div className="*:text-[16px]">
                            <p>NIN</p>
                            <p>********9112</p>
                        </div>

                        <div className="*:text-[16px]">
                            <p>Photo</p>
                            <p className="text-Green_primary">view</p>
                        </div>

                        <div className="*:text-[16px]">
                            <p>Valid Document</p>
                            <p>International Passport</p>
                            <p className="text-Green_primary">View</p>
                        </div>

                        <div className="*:text-[16px]">
                            <p>Proof of Address</p>
                            <p>Utility bill</p>
                            <p className="text-Green_primary">View</p>
                        </div>

                        <div className="*:text-[16px]">
                            <p>Next of Kin Name</p>
                            <p>Olu Martins Jnr</p>
                        </div>

                        <div className="*:text-[16px]">
                            <p>Next of Kin Relationship</p>
                            <p>Brother</p>
                        </div>

                        <div className="*:text-[16px]">
                            <p>Next of Kin Address</p>
                            <p>13, Yeye Olowu Str, Lekki phase 1</p>
                        </div>
                    </section>

                    {/* set verification status */}
                    <section>
                        <Form action="">
                            <Label>Status</Label>
                            <Select onValueChange={handleChange}>
                                <SelectTrigger className="w-[200px] border-1 cursor-pointer p-5 rounded-[8px]">
                                    <SelectValue placeholder="" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Approve">Approve</SelectItem>
                                    <SelectItem value="Decline">Decline</SelectItem>
                                    <SelectItem value="Pending">Pending</SelectItem>
                                </SelectContent>
                            </Select>

                            {/* text field is declined */}
                            {verificationStatus === 'Decline' && (
                                <div className="mt-5">
                                    <p className="text-[16px]">Reason why?</p>
                                    <textarea
                                        className="border placeholder:text-[16px] placeholder:text-[rgba(82,89,100,1)] border-[rgba(0,128,128,1)] w-[200px] h-[80px] mt-4 rounded-[5px] resize-none p-2"
                                        placeholder="Expired international passport"
                                    ></textarea>
                                </div>
                            )}
                            <div className="mt-3">
                                <button
                                    type="submit"
                                    className="bg-[rgba(0,128,128,1)] text-white w-[200px] border-2 p-2 h-[50px] rounded-[8px] cursor-pointer hover:opacity-85 transition-all"
                                >
                                    Submit
                                </button>
                            </div>
                        </Form>
                    </section>
                </div>
            </section>
        </div>
        // <div className="px-10">
        //     <div
        //         onClick={() => {
        //             router.push('/investor');
        //         }}
        //         className="flex items-center gap-5 cursor-pointer"
        //     >
        //         <GoArrowLeft className="text-[20px] font-bold" />
        //         <p className="text-lg font-semibold">{profileName}</p>
        //         <VerificationStatus status={data?.status as any} />
        //     </div>

        //     <TabsNav id={id as string} />

        //     {isKycLoading ? (
        //         <span>Loading...</span>
        //     ) : data ? (
        //         <div className="grid grid-cols-1 gap-10 mt-3 sm:grid-cols-[1fr_auto]">
        //             <section className="grid grid-cols-1 gap-10 sm:grid-cols-2">
        //                 <div className="*:text-[16px]">
        //                     <p>Status</p>
        //                     <VerificationStatus status={data?.status as any} />
        //                 </div>

        //                 <div className="*:text-[16px]">
        //                     <p>BVN</p>
        //                     <p>{data.bvn || 'Nil'}</p>
        //                 </div>

        //                 <div className="*:text-[16px]">
        //                     <p>NIN</p>
        //                      <p>{data.nin || 'Nil'}</p>
        //                 </div>

        //                 <div className="*:text-[16px]">
        //                     <p>Photo</p>
        //                     <p className="text-Green_primary">view</p>
        //                 </div>

        //                 <div className="*:text-[16px]">
        //                     <p>Valid Document</p>
        //                     <p>International Passport</p>
        //                     <p className="text-Green_primary">View</p>
        //                 </div>

        //                 <div className="*:text-[16px]">
        //                     <p>Proof of Address</p>
        //                     <p>Utility bill</p>
        //                     <p className="text-Green_primary">View</p>
        //                 </div>

        //                 <div className="*:text-[16px]">
        //                     <p>Next of Kin Name</p>
        //                     <p>{data.nextOfKin?.name || 'Nil'}</p>
        //                 </div>

        //                 <div className="*:text-[16px]">
        //                     <p>Next of Kin Relationship</p>
        //                     <p>{data.nextOfKin?.relationship || 'Nil'}</p>
        //                 </div>

        //                 <div className="*:text-[16px]">
        //                     <p>Next of Kin Address</p>
        //                     <p>{data.address || 'Nil'}</p>
        //                 </div>
        //             </section>

        //             {/* set verification status */}
        //             <section>
        //                 <Form action="">
        //                     <Label>Status</Label>
        //                     <Select onValueChange={handleChange}>
        //                         <SelectTrigger className="w-[200px] border-2 p-5 rounded-[8px]">
        //                             <SelectValue placeholder="" />
        //                         </SelectTrigger>
        //                         <SelectContent>
        //                             <SelectItem value="Approve">Approve</SelectItem>
        //                             <SelectItem value="Decline">Decline</SelectItem>
        //                             <SelectItem value="Pending">Pending</SelectItem>
        //                         </SelectContent>
        //                     </Select>

        //                     {/* text field is declined */}
        //                     {verificationStatus === 'Decline' && (
        //                         <div className="mt-5">
        //                             <p className="text-[16px]">Reason why?</p>
        //                             <textarea
        //                                 className="border w-[200px] h-[80px] mt-4 rounded-[5px] resize-none p-2"
        //                                 value={'Expired international passport'}
        //                             ></textarea>
        //                         </div>
        //                     )}
        //                     <div className="mt-3">
        //                         <button
        //                             type="submit"
        //                             className="bg-Green_primary text-white w-[200px] border-2 p-2 h-[50px] rounded-[8px] cursor-pointer"
        //                         >
        //                             Submit
        //                         </button>
        //                     </div>
        //                 </Form>
        //             </section>
        //         </div>
        //     ) : (
        //         <span>KYC not found</span>
        //     )}
        // </div>
    );
}
