'use client';

import CreateInvestorForm from '@llh/components/ui/form/investor/create-form';
import { useGetAllSearchParams, useInvestor } from '@llh/hooks';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { GoArrowLeft } from 'react-icons/go';

const CreateInvestorFormContainer = () => {
    const router = useRouter();
    const [isUpload, setUpload] = useState(false);
    const params = useGetAllSearchParams();

    const { createInvestor, createInvestorResponse } = useInvestor({});

    const { isLoading } = createInvestorResponse;

    const handleSubmit = (values) => {
        createInvestor({
            payload: values,
            options: { noSuccessMessage: true, successMessage: 'Investor created successfully' }
        }).then(({ data }: any) => {
            if (data) {
                router.push('/investor')
            }
        })
    };

    return (
        <div className="">
            <section className="max-w-[1153px] mx-auto min-h-[85px]  px-4 [@media(min-width:680px)]:pl-[45px] sm:pl-[78px]">
                <div
                    onClick={() => {
                        router.push('/investor');
                    }}
                    className="  h-[85px] flex items-center gap-4 sm:text-[20px] font-inter font-medium"
                >
                    <GoArrowLeft className="text-[20px] font-bold cursor-pointer" />
                    <p className="font-semibold">Add Investor</p>
                </div>
                {isUpload === false && (
                    <div onClick={() => setUpload(!isUpload)} className="flex items-center gap-3 mt-10 cursor-pointer">
                        <Image src={'/images/user.png'} alt="user-picture" width={72} height={72} />
                        <p className="text-[rgba(0,128,128,1)] sm:text-[16px] font-semibold">Upload photo</p>
                    </div>
                )}
                {isUpload === true && (
                    <div onClick={() => setUpload(!isUpload)} className="flex items-center gap-3 mt-3 cursor-pointer ">
                        <Image src={'/images/change-image.png'} alt="user-picture" width={72} height={72} />
                        <p className="text-[rgba(0,128,128,1)] sm:text-[16px] font-semibold">Tap to change photo</p>
                    </div>
                )}
                <CreateInvestorForm handleSubmit={handleSubmit} isLoading={isLoading} type={params.type} />
            </section>
        </div>
    );
};
export default CreateInvestorFormContainer;
