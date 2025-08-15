'use client';

import BackButton from '@llh/components/general/backbutton';
import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import Previews from '@llh/components/general/_component/Previews';

export default function Page() {
    const [file, setFile] = useState<File[]>([]);
    const router = useRouter();

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, _type?: string, index?: number) => {
        const fileList = e.target.files;

        if (!fileList) return;

        const fileArray = Array.from(fileList);
        if (typeof index === 'number') {
            setFile((prev) => {
                const updated = [...prev];
                updated[index] = fileArray[0]; // Replace at index
                return updated;
            });
        } else {
            // Adding new images
            setFile((prev) => [...prev, ...fileArray]);
        }
    };

    const removeFile = (index: number) => {
        const remainingFiles = file.filter((el) => el !== file[index]);
        setFile([...remainingFiles]);
    };

    return (
        <div className="px-10">
            <BackButton isArrow={true} title="Add New Plots" isBadge={false} />
            <div className="my-9">
                <p className="text-[12px] font-semibold">2/ 4: Plot informations</p>
            </div>

            {/* container */}
            <div className=" flex flex-wrap gap-10">
                {/* upload landed property */}
                <input id="fileInput" hidden type="file" accept="image/*" multiple onChange={handleFileUpload} />

                <label htmlFor="fileInput">
                    <div className="border border-dashed border-[#B8C4CE] w-50 h-40 cursor-pointer flex flex-col justify-center items-center p-5 text-center rounded-[5px]">
                        <Image src={'/images/upload.svg'} alt="upload document" width={30} height={30} />
                        <span className="text-[12px] ">Upload all Land property photos</span>
                        <span className="text-[8px]">Max file size 5MB</span>
                    </div>
                </label>

                {/* landed property preview */}
                {/* <div className="flex flex-wrap gap-10 rounded-[5px] overflow-x-scroll">
                    {file &&
                        file.map((property, index) => {
                            const src = URL.createObjectURL(property);
                            return (
                                <div key={index} className="border-2 shrink-0 rounded-[5px] relative">
                                    <input
                                        id={`fileUpdate${index}`}
                                        hidden
                                        type="file"
                                        accept="image/*"
                                        multiple
                                        onChange={(e) => handleFileUpload(e, index)}
                                    />
                                    <Image
                                        src={src}
                                        alt=""
                                        width={40}
                                        height={30}
                                        className="w-50 h-40 rounded-[5px]"
                                    />
                                    <label htmlFor={`fileUpdate${index}`}>
                                        <div className="bg-white flex justify-center items-center w-9 h-9 rounded-full absolute bottom-3 right-15 cursor-pointer">
                                            <Image src={'/images/edit.png'} width={20} height={20} alt="edit" />
                                        </div>
                                    </label>
                                    <div
                                        onClick={() => removeFile(index)}
                                        className="bg-white flex justify-center items-center w-9 h-9 rounded-full absolute bottom-3 right-2 cursor-pointer"
                                    >
                                        <Image src={'/images/trash.png'} width={20} height={20} alt="trash" />
                                    </div>
                                </div>
                            );
                        })}
                </div> */}
                <Previews
                    handleFileUpload={handleFileUpload}
                    removeFile={removeFile}
                    file={file}
                    documentType="image"
                />
            </div>

            <div>
                <button
                    onClick={() => {
                        router.push('/plots/plot-4');
                    }}
                    className="w-40 hover:opacity-80 cursor-pointer bg-Green_primary text-[18px] py-2 mt-20 rounded-[5px] text-white"
                >
                    Continue
                </button>
            </div>
        </div>
    );
}
