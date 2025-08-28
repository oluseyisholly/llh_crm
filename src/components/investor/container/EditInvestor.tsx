'use client';

import { uploadToCloudinary } from '@llh/_shared/_utils/upload';
import EditInvestorForm from '@llh/components/ui/form/investor/edit-form';
import { useGetAllSearchParams } from '@llh/hooks';
import { getInvestor } from '@llh/queries/investor';
import { Input } from '@packages/ui';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { GoArrowLeft } from 'react-icons/go';
import { useQuery } from 'react-query';
import { toast } from 'sonner';

const EditInvestorFormContainer = () => {
    const router = useRouter();
    const params = useGetAllSearchParams();
    const { id } = useParams();
    const [image, setImage] = useState('');

    const { data } = useQuery(['investor', id], () => getInvestor(id as string));

    return (
        <div className="">
            <section className="max-w-[1153px] mx-auto min-h-[85px]  px-4 [@media(min-width:680px)]:pl-[45px] sm:pl-[78px]">
                <div
                    onClick={() => {
                        router.back();
                    }}
                    className="  h-[85px] flex items-center gap-4 sm:text-[20px] font-inter font-medium"
                >
                    <GoArrowLeft className="text-[20px] font-bold cursor-pointer" />
                    <p className="font-semibold">Edit Investor</p>
                </div>

                <div className="flex items-center gap-3 mt-10 cursor-pointer">
                    {/* Label makes image & text clickable */}
                    <label htmlFor="file-upload" className="flex items-center gap-3 cursor-pointer">
                        <Image
                            src={image || data?.meta?.profileImage || '/images/user.png'}
                            alt="user-picture"
                            width={72}
                            height={72}
                            className="rounded-full"
                        />
                        <p className="text-[rgba(0,128,128,1)] sm:text-[16px] font-semibold">Upload photo</p>
                    </label>

                    {/* Hidden input, triggered by label */}
                    <Input
                        id="file-upload"
                        type="file"
                        className="hidden"
                        onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                                try {
                                    const cloudinaryUrl = await uploadToCloudinary(file);
                                    setImage(cloudinaryUrl);
                                } catch (error: any) {
                                    toast.error(error.message || 'Error uploading image');
                                }
                            }
                        }}
                    />
                </div>
                <EditInvestorForm type={params.type} data={data} image={image}/>
            </section>
        </div>
    );
};
export default EditInvestorFormContainer;
