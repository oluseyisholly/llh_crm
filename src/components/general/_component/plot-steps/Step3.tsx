'use client';

import { uploadToCloudinary } from '@llh/_shared/_utils/upload';
import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import Previews from '@llh/components/general/_component/Previews';
import BackButton from '@llh/components/general/backbutton';
import { clearSubDistrictForm } from '@llh/redux/slices/plot';
import { useAppDispatch, useAppSelector } from '@llh/redux/store';
import { useCreateSubDistrictMutation, useUpdateSubDistrictMutation } from '@llh/services';
import { deleteFiles, processFiles, uploadMany } from '@packages/utils/fileProcessor';
import { IconLoader2 } from '@tabler/icons-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { toast } from 'sonner';

export default function PlotStepThree({ id }: { id: string | undefined }) {
    // const searchParams = useSearchParams();

    const subDistrictForm = useAppSelector((state) => state.plot.subDistrictForm) as PlotNameSpace.ISubDistrict;
    const existingSubdistrictData = useAppSelector((state) => state.plot.lastResponse) as PlotNameSpace.ISubDistrict;
    const subDistrictData = id ? existingSubdistrictData : subDistrictForm;
    // console.log({ subDistrictData });
    const [submitState, setSubmitState] = useState(false);

    const [file, setFile] = useState<File[] | string[]>(id ? subDistrictData?.images || [] : []);
    const router = useRouter();
    const dispatch = useAppDispatch();

    const [updateSubDistrict, { isLoading }] = useUpdateSubDistrictMutation();
    const [createSubDistrict, { isLoading: isLoadingCreation }] = useCreateSubDistrictMutation();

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
            setSubmitState(true);
            
            if (!file[0]) {
                toast.error('Please upload at least one image');
                setSubmitState(false);
                return;
            }

            const cloudinaryUrl = await uploadToCloudinary(file[0] as File);
            
            if (!cloudinaryUrl) {
                toast.error('Failed to upload image. Please try again.');
                setSubmitState(false);
                return;
            }

            const update = { ...subDistrictData, id: id as string, images: [cloudinaryUrl] };
            const create = { ...subDistrictData, images: [cloudinaryUrl], soldPlots: 0, status: 'available' };

            const result = id
                ? await updateSubDistrict(update as any).unwrap()
                : await createSubDistrict(create as any).unwrap();

            if (result.status) {
                toast.success(id ? 'Plot updated successfully' : 'Plot created Successfully');
                dispatch(clearSubDistrictForm());
                router.push('/plots');
            }
        } catch (error: any) {
            const errorMessage = error?.message || 'Error updating the plot. Please try again!';
            toast.error(errorMessage);
            console.error('Plot upload error:', error);
        } finally {
            setSubmitState(false);
        }
    };

    return (
        <div className="px-10">
            <BackButton isArrow={true} title={id ? 'Edit Plot' : 'Add Plot'} isBadge={false} />
            <div className="my-9">
                <p className="text-[12px] font-semibold">3 / 3: Property Photo</p>
            </div>

            {/* container */}
            <div className=" flex flex-wrap gap-10">
                {/* upload landed property */}
                <input id="fileInput" hidden type="file" accept="image/*" multiple onChange={handleFileUpload} />

                <div className="w-full max-w-[420px] ">
                    <div className="border bg-white border-dashed h-[200px] mb-4 border-[#B8C4CE]  flex flex-col justify-center items-center p-5 text-center rounded-[5px]">
                        <Image src={'/images/upload.svg'} alt="upload document" width={30} height={30} />
                        <div>
                            <span className="text-[12px] ">Upload Land Properties photo</span>{' '}
                            <label htmlFor="fileInput">
                                <span className="text-[12px] cursor-pointer text-teal-800 underline">Choose file</span>
                            </label>
                        </div>
                    </div>
                    <div className="text-[8px] text-[#B8C4CE] flex justify-between w-full">
                        <p>Supported formats: PDF, JPG, PNG, WEBP</p>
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
                    disabled={submitState}
                    className="w-40 hover:opacity-80 cursor-pointer bg-Green_primary text-[18px] py-2 mt-20 rounded-[5px] text-white"
                >
                    {isLoading || isLoadingCreation ? (
                        <IconLoader2 className="mr-2 h-10 w-10 animate-spin" />
                    ) : (
                        'Submit'
                    )}
                </button>
            </div>
        </div>
    );
}
