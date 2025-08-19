'use client';

import BackButton from '@llh/components/general/backbutton';
import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function Page() {
    const [file, setFile] = useState<File[]>([]);
    const router = useRouter();

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const fileList = e.target.files;
        if (!fileList) return;
        const fileArray = Array.from(fileList);
        setFile((prev) => [...prev, ...fileArray]);
    };

    return (
        <div className="px-10">
            <BackButton isArrow={true} title="Add New Plots" isBadge={false} />
            <div className="my-9">
                <p className="text-[12px] font-semibold">1/ 4: Plot informations</p>
            </div>
            <input id="fileInput" hidden type="file" accept="image/*" multiple onChange={handleFileUpload} />

            <div className="flex gap-10 ">
                <label htmlFor="fileInput">
                    <div className="border-2 border-dashed border-Green_primary w-50 h-40 cursor-pointer flex flex-col justify-center items-center p-5 text-center rounded-[5px]">
                        <Image src={'/images/upload.svg'} alt="upload document" width={30} height={30} />
                        <span className="text-[12px] ">Upload all Land property photos</span>
                        <span className="text-[8px]">Max file size 5MB</span>
                    </div>
                </label>

                <div className="flex gap-10 rounded-[5px] overflow-x-scroll">
                    {file &&
                        file.map((property, index) => {
                            const src = URL.createObjectURL(property);
                            return (
                                <div key={index} className="border-2 shrink-0 rounded-[5px] relative">
                                    <Image
                                        src={src}
                                        alt=""
                                        width={40}
                                        height={30}
                                        className="w-50 h-40 rounded-[5px]"
                                    />
                                    <div
                                        onClick={() => {}}
                                        className="absolute flex items-center justify-center bg-white rounded-full w-9 h-9 bottom-3 right-15"
                                    >
                                        <Image src={'/images/edit.png'} width={20} height={20} alt="edit" />
                                    </div>
                                    <div
                                        onClick={() => {}}
                                        className="absolute flex items-center justify-center bg-white rounded-full w-9 h-9 bottom-3 right-2"
                                    >
                                        <Image src={'/images/trash.png'} width={20} height={20} alt="trash" />
                                    </div>
                                </div>
                            );
                        })}
                </div>
            </div>

            <div>
                <button
                    onClick={() => {
                        router.push('/plot/plot-4');
                    }}
                    className="w-40 hover:opacity-80 cursor-pointer bg-Green_primary text-[18px] py-2 mt-20 rounded-[5px] text-white"
                >
                    Continue
                </button>
            </div>
        </div>
    );
}
