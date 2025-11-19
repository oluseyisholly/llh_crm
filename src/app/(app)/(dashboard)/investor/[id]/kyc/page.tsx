/* eslint-disable @next/next/no-img-element */
'use client';

import { GoArrowLeft } from 'react-icons/go';
import { useEffect, useState } from 'react';
import Form from 'next/form';
import { useParams, useRouter } from 'next/navigation';
import VerificationStatus from '@llh/components/general/verification-status';
import TabsNav from '@llh/components/_shared/TabsNav';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { getKYC, manageKYC } from '@llh/queries/kyc';
import { toast } from 'sonner';
import { getInvestor } from '@llh/queries/investor';
import { LLHSelect } from '@packages/ui/select-new';
import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogTitle, AlertDialogTrigger } from '@packages/ui';
import { useAppSelector } from '@llh/redux/store';
import { actionKeys, findAction, ModuleKeys } from '@llh/utils/permissions';

type VerificationStatus = 'Approve' | 'Pending' | 'Decline';

export default function Kyc() {
    const queryClient = useQueryClient();
    const handleChange = (value: string) => {
        setVerification(value);
    };

    const router = useRouter();
    const { id } = useParams();

    const permissionData = useAppSelector((state) => state.permission)
    const canEditInvestor = findAction(ModuleKeys.investor, actionKeys.canUpdate, permissionData);

    const { data } = useQuery(['investorKyc', id], () => getKYC(String(id)));
    const { data: investorData } = useQuery(['investor', id], () => getInvestor(String(id)));
    const [verificationStatus, setVerification] = useState<VerificationStatus | string>(data?.status);

    useEffect(() => {
        if (data?.status) {
            setVerification(data.status);
        }
    }, [data]);

    const mutation = useMutation(manageKYC, {
        onSuccess: () => {
            queryClient.invalidateQueries(['investorKyc', id]);
        },
        onError: (error: Error) => {
            toast.error(error.message);
        }
    });

    const handleSubmit = (formData: FormData) => {
        const reason = formData.get('declineReason') as string;
        mutation.mutate({
            id: String(id),
            status: verificationStatus.toLowerCase(),
            declineReason: reason
        });
    };

    console.log(investorData?.verified, 'tr -- poo');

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
                        {investorData?.firstName} {investorData?.lastName}
                    </p>
                    <VerificationStatus status={investorData?.verified ? 'verified' : 'pending'} />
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
                            <AlertDialog>
                                <AlertDialogTrigger className="text-Green_primary cursor-pointer">
                                    View
                                </AlertDialogTrigger>


                                <AlertDialogContent className="px-10 rounded-[2px]">
                                <AlertDialogTitle>Photo</AlertDialogTitle>
                                    <img
                                        src={data?.documents?.find((doc) => doc?.type === 'photo')?.url || ''}
                                        alt="proof of address"
                                    />
                                    <AlertDialogCancel onClick={() => {}} className="h-12 w-[150px]">
                                        <div>Cancel</div>
                                    </AlertDialogCancel>
                                </AlertDialogContent>
                            </AlertDialog>
                        </div>

                        <div className="*:text-[16px]">
                            <p>Employer&lsquo;s Name</p>
                            <p>{data?.employer?.name || 'Not available'}</p>
                        </div>

                        <div className="*:text-[16px]">
                            <p>Valid Document</p>
                            <p>International Passport</p>
                            <AlertDialog>
                                <AlertDialogTrigger className="text-Green_primary cursor-pointer">
                                    View
                                </AlertDialogTrigger>

                                <AlertDialogContent className="px-10 rounded-[2px]">
                                <AlertDialogTitle>International Passport</AlertDialogTitle>
                                    <img
                                        src={
                                            data?.documents?.find((doc) => doc?.type === 'international-passport')
                                                ?.url || ''
                                        }
                                        alt="proof of address"
                                    />
                                    <AlertDialogCancel onClick={() => {}} className="h-12 w-[150px]">
                                        <div>Cancel</div>
                                    </AlertDialogCancel>
                                </AlertDialogContent>
                            </AlertDialog>
                        </div>

                        <div className="*:text-[16px]">
                            <p>Employer&lsquo;s Address</p>
                            <p>{data?.employer?.address || 'Not available'}</p>
                        </div>

                        <div className="*:text-[16px]">
                            <p>Employer&lsquo;s Phone Number</p>
                            <p>{data?.employer?.phoneNumber || 'Not available'}</p>
                        </div>

                        {data?.meta?.jointAccount?.isJointAccount && (
                            <div className="sm:col-span-2 grid grid-cols-1 gap-4 p-4 rounded-[12px] border border-[rgba(0,0,0,0.08)] bg-[#F9FBFF]">
                                <p className="text-[16px] font-semibold text-[#1B1E21]">Spouse/Partner</p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <p className="text-[14px] text-[rgba(109,119,134,1)]">BVN</p>
                                    <p className="text-[18px] font-medium">
                                        {data?.meta?.jointAccount?.identification?.spouseBvn
                                            ? `********${data?.meta?.jointAccount?.identification?.spouseBvn?.slice(-4)}`
                                            : 'Not available'}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-[14px] text-[rgba(109,119,134,1)]">Next of Kin Name</p>
                                    <p className="text-[18px] font-medium">
                                        {data?.meta?.jointAccount?.personalInfo?.spouseNextOfKin?.name || 'Not available'}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-[14px] text-[rgba(109,119,134,1)]">Next of Kin Relationship</p>
                                    <p className="text-[18px] font-medium">
                                        {data?.meta?.jointAccount?.personalInfo?.spouseNextOfKin?.relationship || 'Not available'}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-[14px] text-[rgba(109,119,134,1)]">Next of Kin Address</p>
                                    <p className="text-[18px] font-medium">
                                        {data?.meta?.jointAccount?.personalInfo?.spouseNextOfKin?.address || 'Not available'}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-[14px] text-[rgba(109,119,134,1)]">Employer Name</p>
                                    <p className="text-[18px] font-medium">
                                        {data?.meta?.jointAccount?.personalInfo?.spouseEmployer?.name || 'Not available'}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-[14px] text-[rgba(109,119,134,1)]">Employer Address</p>
                                    <p className="text-[18px] font-medium">
                                        {data?.meta?.jointAccount?.personalInfo?.spouseEmployer?.address || 'Not available'}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-[14px] text-[rgba(109,119,134,1)]">Employer Phone</p>
                                    <p className="text-[18px] font-medium">
                                        {data?.meta?.jointAccount?.personalInfo?.spouseEmployer?.phoneNumber || 'Not available'}
                                    </p>
                                </div>
                                <div className="grid gap-2">
                                    <p className="text-[14px] text-[rgba(109,119,134,1)]">Passport</p>
                                    {data?.meta?.jointAccount?.documents?.spouse?.some(
                                        (doc: any) => doc?.type === 'international-passport'
                                    ) ? (
                                        <AlertDialog>
                                            <AlertDialogTrigger className="text-Green_primary cursor-pointer">
                                                View
                                            </AlertDialogTrigger>
                                            <AlertDialogContent className="px-10 rounded-[2px]">
                                                <AlertDialogTitle>Spouse/Partner Passport</AlertDialogTitle>
                                                <img
                                                    src={
                                                        data?.meta?.jointAccount?.documents?.spouse?.find(
                                                            (doc: any) => doc?.type === 'international-passport'
                                                        )?.url || ''
                                                    }
                                                    alt="Spouse/Partner Passport"
                                                />
                                                <AlertDialogCancel onClick={() => {}} className="h-12 w-[150px]">
                                                    <div>Cancel</div>
                                                </AlertDialogCancel>
                                            </AlertDialogContent>
                                        </AlertDialog>
                                    ) : (
                                        <p className="text-[18px] font-medium">Not available</p>
                                    )}
                                </div>
                                <div className="grid gap-2">
                                    <p className="text-[14px] text-[rgba(109,119,134,1)]">Photo</p>
                                    {data?.meta?.jointAccount?.documents?.spouse?.some(
                                        (doc: any) => doc?.type === 'photo'
                                    ) ? (
                                        <AlertDialog>
                                            <AlertDialogTrigger className="text-Green_primary cursor-pointer">
                                                View
                                            </AlertDialogTrigger>
                                            <AlertDialogContent className="px-10 rounded-[2px]">
                                                <AlertDialogTitle>Spouse/Partner Photo</AlertDialogTitle>
                                                <img
                                                    src={
                                                        data?.meta?.jointAccount?.documents?.spouse?.find(
                                                            (doc: any) => doc?.type === 'photo'
                                                        )?.url || ''
                                                    }
                                                    alt="Spouse/Partner Photo"
                                                />
                                                <AlertDialogCancel onClick={() => {}} className="h-12 w-[150px]">
                                                    <div>Cancel</div>
                                                </AlertDialogCancel>
                                            </AlertDialogContent>
                                        </AlertDialog>
                                    ) : (
                                        <p className="text-[18px] font-medium">Not available</p>
                                    )}
                                </div>
                                </div>
                            </div>
                        )}
                    </section>

                    {/* set verification status */}
                    {canEditInvestor && (
                        <section>
                            <Form action={handleSubmit}>
                                <LLHSelect
                                    label="Status"
                                    name="status"
                                    onChange={(e) => {
                                        handleChange(e.target.value);
                                    }}
                                    value={verificationStatus}
                                    options={[
                                        { label: 'Approve', value: 'approved' },
                                        { label: 'Pending', value: 'pending' },
                                        { label: 'Decline', value: 'declined' }
                                    ]}
                                />

                                {/* text field is declined */}
                                {verificationStatus === 'declined' && (
                                    <div className="mt-5">
                                        <p className="text-[16px]">Reason why?</p>
                                        <textarea
                                            name="declineReason"
                                            defaultValue={data?.meta?.declineReason || ''}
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
                                        {mutation.isLoading ? 'Submitting...' : 'Submit'}
                                    </button>
                                </div>
                            </Form>
                        </section>
                    )}
                </div>
            </section>
        </div>
    );
}
