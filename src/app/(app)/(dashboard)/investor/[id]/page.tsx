'use client';

import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { GoArrowLeft } from 'react-icons/go';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger
} from '@packages/alert-dialog';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import VerificationStatus from '@llh/components/general/verification-status';
import { Button } from '@packages/button';
import Tabs from '@llh/components/_shared/Tabs';
import { useState } from 'react';
import TabsNav from '@llh/components/_shared/TabsNav';

export default function Profile() {
    const pathname = usePathname();
    const profileName = 'Olu Martins';
    const status = 'verified';
    const router = useRouter();

    const { id } = useParams();

    const searchParams = useSearchParams();
    const queryTag = searchParams.get('tag') || 'profile';

    return (
        <div className="px-10">
            <div onClick={() => router.push('/investor')} className="flex items-center gap-5 cursor-pointer">
                <GoArrowLeft className="text-[20px] font-bold" />
                <p className="text-lg font-semibold">{profileName}</p>
                <VerificationStatus status={status} />
            </div>

            {/* <div className="w-2/3 mt-7">
                <Tabs
                    selectedTabIndex={selectedTabIndex}
                    onTabClick={(index) => handleTabClick(index, tabs[index].id)}
                    tabs={tabs}
                />
            </div> */}

            <section className="w-full mt-8"></section>
            <TabsNav id={id as string} />

            <div className="flex justify-between mt-5">
                <section className="grid gap-5">
                    <p className="font-semibold text-[20px]">Olu Martins</p>
                    <div>
                        <p>Email Address</p>
                        <p>olumartins@gmail.com</p>
                    </div>
                    <div>
                        <p>Phone Number</p>
                        <p>+2348088049907</p>
                    </div>
                    <div>
                        <p>City</p>
                        <p>Nigeria</p>
                    </div>
                    <div>
                        <p>Agent</p>
                        <p>Joseph Ajayi</p>
                    </div>
                    <div>
                        <p>Status</p>
                        <VerificationStatus status={'verified'} />
                    </div>
                    <div>
                        <p>Date Added</p>
                        <p>Dec 3, 2022</p>
                    </div>
                    <div>
                        <p>Last Interaction</p>
                        <p>Dec 3, 2022</p>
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

            <div className="flex gap-3 mt-10">
                <div>
                    <AlertDialog>
                        <AlertDialogTrigger className="bg-white text-Red_primary border-2 hover:bg-Red_primary hover:text-white cursor-pointer border-Red_primary w-[150px] h-[40px] rounded-[8px]">
                            Delete
                        </AlertDialogTrigger>
                        <AlertDialogTrigger className="ml-5 cursor-pointer hover:bg-black hover:text-white bg-white text-black border-2 border-black w-[160px] h-[40px] rounded-[8px]">
                            Deactivate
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
                                <AlertDialogAction onClick={() => {}} className="bg-Red_primary h-12 w-[150px]">
                                    Delete
                                </AlertDialogAction>
                                <AlertDialogCancel onClick={() => {}} className="h-12 w-[150px]">
                                    <div>Cancel</div>
                                </AlertDialogCancel>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>
            </div>
        </div>
    );
}
