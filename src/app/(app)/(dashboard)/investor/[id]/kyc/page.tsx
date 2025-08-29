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

type VerificationStatus = 'Approve' | 'Pending' | 'Decline';

export default function Kyc() {
    const handleChange = (value: string) => {
        setVerification(value);
    };

    const router = useRouter();
    const { id } = useParams();

    const { getInvestorKycData } = useInvestor({
        id: id as string,
        callInvestorKyc: true
    });
    const { getInvestorData } = useInvestor({ id: id as string });
    const { data } = getInvestorKycData || {};
    const [verificationStatus, setVerification] = useState<VerificationStatus | string>(data?.status);

    const { createOrUpdateKYC, createOrUpdateKYCResponse } = useInvestor({});

    const { isLoading } = createOrUpdateKYCResponse;

    const handleSubmit = (formData: FormData) => {
        const reason = formData.get('declineReason') as string;
        createOrUpdateKYC({
            payload: { id, status: verificationStatus.toLowerCase(), declineReason: reason },
            options: { noSuccessMessage: true, successMessage: 'KYC updated successfully' }
        });
    };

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
                    <p className="font-semibold">
                        {getInvestorData?.data?.firstName} {getInvestorData?.data?.lastName}
                    </p>
                    <VerificationStatus status={getInvestorData?.data?.status || "pending"} />
                </div>

                <TabsNav id={id as string} />

                <div className="grid grid-cols-1 gap-10 mt-3 sm:grid-cols-[1fr_auto]">
                    <section className="grid grid-cols-1 gap-10 sm:grid-cols-2">
                        <div className="*:text-[16px]">
                            <p>KYC Status</p>
                            <VerificationStatus status={data?.status || 'unverified'} />
                        </div>

                        <div className="*:text-[16px]">
                            <p>Next of Kin Name</p>
                            <p>{data?.nextOfKin?.name || 'Not available'}</p>
                        </div>

                        <div className="*:text-[16px]">
                            <p>BVN</p>
                            <p>{data?.bvn ? `********${data?.bvn?.slice(-4)}` : 'Not added yet'}</p>
                        </div>

                        <div className="*:text-[16px]">
                            <p>Next of Kin Relationship</p>
                            <p>{data?.nextOfKin?.relationship || 'Not available'}</p>
                        </div>

                        <div className="*:text-[16px]">
                            <p>NIN</p>
                            <p>{data?.nin ? `********${data?.nin?.slice(-4)}` : 'Not added yet'}</p>
                        </div>

                        <div className="*:text-[16px]">
                            <p>Next of Kin Address</p>
                            <p>{data?.nextOfKin?.address || 'Not available'}</p>
                        </div>

                        <div className="*:text-[16px]">
                            <p>Photo</p>
                            <p className="text-Green_primary">view</p>
                        </div>

                        <div className="*:text-[16px]">
                            <p>Employer&lsquo;s Name</p>
                            <p>{data?.employer?.name || 'Not available'}</p>
                        </div>

                        <div className="*:text-[16px]">
                            <p>Valid Document</p>
                            <p>International Passport</p>
                            <p className="text-Green_primary">View</p>
                        </div>

                        <div className="*:text-[16px]">
                            <p>Employer&lsquo;s Address</p>
                            <p>{data?.employer?.address || 'Not available'}</p>
                        </div>

                        <div className="*:text-[16px]">
                            <p>Proof of Address</p>
                            <p>Utility bill</p>
                            <p className="text-Green_primary">View</p>
                        </div>

                        <div className="*:text-[16px]">
                            <p>Employer&lsquo;s Phone Number</p>
                            <p>{data?.employer?.phoneNumber || 'Not available'}</p>
                        </div>
                    </section>

                    {/* set verification status */}
                    <section>
                        <Form action={handleSubmit}>
                            <Label>Status</Label>
                            <Select onValueChange={handleChange} defaultValue={data?.status || "pending"}>
                                <SelectTrigger className="w-[200px] border-1 cursor-pointer p-5 rounded-[8px]">
                                    <SelectValue placeholder="" />
                                </SelectTrigger>
                                <SelectContent defaultValue={data?.status || "pending"}>
                                    <SelectItem value="approved">Approve</SelectItem>
                                    <SelectItem value="decline">Decline</SelectItem>
                                    <SelectItem value="pending">Pending</SelectItem>
                                </SelectContent>
                            </Select>

                            {/* text field is declined */}
                            {verificationStatus === 'Decline' && (
                                <div className="mt-5">
                                    <p className="text-[16px]">Reason why?</p>
                                    <textarea
                                        name="declineReason"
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
                                    {isLoading ? "Submitting...": "Submit"}
                                </button>
                            </div>
                        </Form>
                    </section>
                </div>
            </section>
        </div>
    );
}
