'use client';

import { uploadToCloudinary } from '@llh/_shared/_utils/upload';
import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import Previews from '@llh/components/general/_component/Previews';
import BackButton from '@llh/components/general/backbutton';
import { clearDistrictForm } from '@llh/redux/slices/plot';
import { useAppDispatch, useAppSelector } from '@llh/redux/store';
import { useCreateDistrictMutation, useUpdateDistrictMutation } from '@llh/services';
import { deleteFiles, processFiles, uploadMany } from '@packages/utils/fileProcessor';
import { IconLoader2 } from '@tabler/icons-react';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useState } from 'react';
import { toast } from 'sonner';

export default function PlotStepTwo() {
    const searchParams = useSearchParams();
    const id = searchParams.get('id');
    console.log({ id });
    // const savedFormValues = useAppSelector((state) => state.plot.formData);
    const districtData = useAppSelector((state) => state.plot.districtForm) as PlotNameSpace.IDistrict;
    // const currentPlotValues = id ? plotToBeUpdatedValues : savedFormValues;

    const [file, setFile] = useState<File[] | string[]>(districtData?.images || []);
    const router = useRouter();
    const dispatch = useAppDispatch();

    const [updateDistrict, { isLoading }] = useUpdateDistrictMutation();
    const [createDistrict, { isLoading: isLoadingCreation }] = useCreateDistrictMutation();

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, _type?: string, index?: number) => {
        const fileList = e.target.files;

        if (!fileList) return;

        const fileArray = Array.from(fileList);
        if (typeof index === 'number') {
            setFile((prev: any) => {
                const updated = [...prev];
                updated[index] = fileArray[0]; // Replace at index
                return updated;
            });
        } else {
            // Adding new images
            setFile((prev: any) => [...prev, ...fileArray]);
        }
    };

    const removeFile = (index: number) => {
        const remainingFiles = file.filter((el) => el !== file[index]) as File[];
        setFile([...remainingFiles]);
    };

    const handleSubmit = async () => {
        try {
            // const finalUrls = await processFiles({
            //     currentFiles: file,
            //     previousUrls: (districtData?.images as string[]) || [],
            //     uploadMany,
            //     onDelete: async (deletedUrls) => {
            //         console.log('Deleted URLs:', deletedUrls);
            //         return await deleteFiles(deletedUrls);
            //     }
            // });

            const cloudinaryUrl = file[0] ? await uploadToCloudinary(file[0] as File) : '';

            id
                ? await updateDistrict({ id: id as string, ...districtData, images: [cloudinaryUrl] })
                : await createDistrict({ ...districtData, images: [cloudinaryUrl] });
            toast.success(id ? 'District updated successfully' : 'District created Successfully');
            dispatch(clearDistrictForm());

            router.push('/plots');
        } catch (error) {
            toast.error('error updating the district. Please Try again!');
            console.log({ error });
        }
    };

    return (
        <div className="px-10">
            <BackButton isArrow={true} title={id ? 'Update District' : 'Add District'} isBadge={false} />
            <div className="my-9">
                <p className="text-[12px] font-semibold">2/ 2: District Photo</p>
            </div>

            {/* container */}
            <div className=" flex flex-wrap gap-10">
                {/* upload landed property */}
                <input id="fileInput" hidden type="file" accept="image/*" multiple onChange={handleFileUpload} />

                <div className="w-full max-w-[420px] ">
                    <div className="border border-dashed bg-white h-[200px] mb-4 border-[#B8C4CE]  flex flex-col justify-center items-center p-5 text-center rounded-[5px]">
                        <Image src={'/images/upload.svg'} alt="upload document" width={30} height={30} />
                        <div>
                            <span className="text-[12px] ">Upload district photos</span>{' '}
                            <label htmlFor="fileInput">
                                <span className="text-[12px] cursor-pointer text-teal-800 underline">Choose file</span>
                            </label>
                        </div>
                    </div>
                    <div className="text-[8px] text-[#B8C4CE] flex justify-between w-full">
                        <p>Supported formats: PDF, JPG, PNG</p>
                        <p>maximum Size: 25MB</p>
                    </div>
                </div>

                <Previews
                    handleFileUpload={handleFileUpload}
                    removeFile={removeFile}
                    file={file}
                    documentType="image"
                />
            </div>

            <div>
                <button
                    onClick={handleSubmit}
                    className="w-40 hover:opacity-80 cursor-pointer bg-Green_primary text-[18px] py-2 mt-20 rounded-[5px] text-white"
                    disabled={isLoading || isLoadingCreation}
                >
                    {(isLoading || isLoadingCreation) ? <IconLoader2 className="mr-2 h-10 w-10 animate-spin" /> : 'Submit'}
                </button>
            </div>
        </div>
    );
}
