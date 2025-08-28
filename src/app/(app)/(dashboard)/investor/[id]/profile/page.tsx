'use client';

import { useParams, useRouter } from 'next/navigation';
import { GoArrowLeft } from 'react-icons/go';
import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger
} from '@packages/alert-dialog';
import VerificationStatus from '@llh/components/general/verification-status';
import { Button, buttonVariants } from '@packages/button';
import TabsNav from '@llh/components/_shared/TabsNav';
import { useInvestor } from '@llh/hooks';
import Image from 'next/image';
import { cn } from '@llh/_shared/_utils/cn';

export default function Profile() {
    const router = useRouter();

    const { id } = useParams();

    const { getInvestorData, deleteInvestor } = useInvestor({ id: id as string });
    const { deactivateInvestor } = useInvestor({});

    const onDelete = () => {
        deleteInvestor(id).then(({ data }: any) => {
            if (data) router.push('/investor');
        });
    };

    const onDeactivate = () => {
        deactivateInvestor({ payload: { id, status: 'deactivated' } }).then(({ data }: any) => {
            console.log(data, "deacTIVATE")
            if (data) router.push('/investor');
        });
    };

    return (
        <div className="">
            <section className="max-w-[1153px] mx-auto min-h-[85px]  px-4 [@media(min-width:680px)]:pl-[45px] sm:pl-[78px]">
                <div
                    onClick={() => router.push('/investor')}
                    className=" cursor-pointer h-[85px] flex items-center gap-4 sm:text-[20px] font-inter font-medium"
                >
                    <GoArrowLeft className="text-[20px] font-bold" />
                    <p className="font-semibold">
                        {getInvestorData?.data?.firstName} {getInvestorData?.data?.lastName}
                    </p>
                    <VerificationStatus status={getInvestorData?.data?.status || 'pending'} />
                </div>
                <TabsNav id={id as string} />
                <div className="flex justify-between mt-5">
                    <section className="grid gap-5">
                        <div className="grid gap-4">
                            <Image src={'/images/profile-picture.png'} alt="profile-pic" width={72} height={72} />
                            <p className="font-semibold text-[20px] ">
                                {getInvestorData?.data?.firstName} {getInvestorData?.data?.lastName}
                            </p>
                        </div>
                    </section>
                    <section>
                        <Button
                            onClick={() => {
                                router.push('/investor/edit');
                            }}
                            className=" px-3 py-2 cursor-pointer text-Green_primary border-2 border-Green_primary rounded-[5px] bg-white"
                        >
                            Edit Profile
                        </Button>
                    </section>
                </div>
                <div className=" w-full mt-6 font-inter grid gap-y-[16px] sm:grid-cols-2 sm:gap-[24px]">
                    <section className="grid gap-[16px]">
                        <div>
                            <p className="text-[16px] text-[rgba(109,119,134,1)] leading-[20px]">Email Address</p>
                            <p className="text-[20px] font-medium leading-[28px]">{getInvestorData?.data?.email}</p>
                        </div>
                        <div>
                            <p className="text-[16px] text-[rgba(109,119,134,1)] leading-[20px]">Phone Number</p>
                            <p className="text-[20px] font-medium leading-[28px]">
                                {getInvestorData?.data?.phoneNumber}
                            </p>
                        </div>
                        <div>
                            <p className="text-[16px] text-[rgba(109,119,134,1)] leading-[20px]">City</p>
                            <p className="text-[20px] font-medium leading-[28px]">{getInvestorData?.data?.city}</p>
                        </div>
                        <div>
                            <p className="text-[16px] text-[rgba(109,119,134,1)] leading-[20px]">Country</p>
                            <p className="text-[20px] font-medium leading-[28px]">{getInvestorData?.data?.country}</p>
                        </div>
                        <div>
                            <p className="text-[16px] text-[rgba(109,119,134,1)] leading-[20px]">Investor Type</p>
                            <p className="text-[20px] font-medium leading-[28px]">
                                {getInvestorData?.data?.meta?.company ? 'Corporate' : 'Individual'}
                            </p>
                        </div>
                        <div>
                            <p className="text-[16px] text-[rgba(109,119,134,1)] leading-[20px]">Status</p>
                            <p className=" text-center p-2">
                                <VerificationStatus status={getInvestorData?.data?.status || 'pending'} />
                            </p>
                        </div>
                    </section>
                    {/* side-two */}
                    <section className="grid gap-[16px]">
                        <div>
                            <p className="text-[16px] text-[rgba(109,119,134,1)] leading-[20px]">Agent</p>
                            <p className="text-[20px] font-medium leading-[28px]">
                                {getInvestorData?.data?.agentName || 'Not Assigned'}
                            </p>
                        </div>
                        <div>
                            <p className="text-[16px] text-[rgba(109,119,134,1)] leading-[20px]">Bank Name</p>
                            <p className="text-[20px] font-medium leading-[28px]">Wema Bank</p>
                        </div>
                        <div>
                            <p className="text-[16px] text-[rgba(109,119,134,1)] leading-[20px]">Bank Account Name</p>
                            <p className="text-[20px] font-medium leading-[28px]">Olu Martins</p>
                        </div>
                        <div>
                            <p className="text-[16px] text-[rgba(109,119,134,1)] leading-[20px]">Bank Account Number</p>
                            <p className="text-[20px] font-medium leading-[28px]">0243658709</p>
                        </div>
                        <div>
                            <p className="text-[16px] text-[rgba(109,119,134,1)] leading-[20px]">Date Added</p>
                            <p className="text-[20px] font-medium leading-[28px]">
                                {new Date(getInvestorData?.data?.createdAt).toLocaleDateString()}
                            </p>
                        </div>
                        <div>
                            <p className="text-[16px] text-[rgba(109,119,134,1)] leading-[20px]">Last Interaction</p>
                            <p className="text-[20px] font-medium leading-[28px]">
                                {new Date(getInvestorData?.data?.lastInteractionDate).toLocaleDateString()}
                            </p>
                        </div>
                    </section>
                </div>

                <div className="flex gap-3 mt-10">
                    <div>
                        <AlertDialog>
                            <AlertDialogTrigger className="bg-white text-Red_primary border-2 hover:bg-Red_primary hover:text-white cursor-pointer border-Red_primary w-[150px] h-[40px] rounded-[8px]">
                                Delete
                            </AlertDialogTrigger>

                            <AlertDialogContent className="px-10 rounded-[2px]">
                                <AlertDialogHeader className="items-center border-red-700 ">
                                    <AlertDialogTitle className="text-center text-3xl w-[300px]">
                                        Are you sure you want to delete this Investor record?
                                    </AlertDialogTitle>
                                    <AlertDialogDescription className="text-lg text-center">
                                        You can’t undo this action.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter className="items-center">
                                    <div
                                        onClick={onDelete}
                                        className={cn(buttonVariants(), 'bg-Red_primary h-12 w-[150px]')}
                                    >
                                        Delete
                                    </div>
                                    <AlertDialogCancel onClick={() => {}} className="h-12 w-[150px]">
                                        <div>Cancel</div>
                                    </AlertDialogCancel>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>

                        <AlertDialog>
                            <AlertDialogTrigger className="ml-5 cursor-pointer hover:bg-black hover:text-white bg-white text-black border-2 border-black w-[160px] h-[40px] rounded-[8px]">
                                Deactivate
                            </AlertDialogTrigger>

                            <AlertDialogContent className="px-10 rounded-[2px]">
                                <AlertDialogHeader className="items-center border-red-700 ">
                                    <AlertDialogTitle className="text-center text-3xl w-[300px]">
                                        Are you sure you want to deactivate this Investor record?
                                    </AlertDialogTitle>
                                    <AlertDialogDescription className="text-lg text-center">
                                        You can’t undo this action.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter className="items-center">
                                    <div
                                        onClick={onDeactivate}
                                        className={cn(buttonVariants(), 'bg-Red_primary h-12 w-[150px]')}
                                    >
                                        Deactivate
                                    </div>
                                    <AlertDialogCancel onClick={() => {}} className="h-12 w-[150px]">
                                        <div>Cancel</div>
                                    </AlertDialogCancel>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </div>
                </div>
            </section>
        </div>
    );
}
