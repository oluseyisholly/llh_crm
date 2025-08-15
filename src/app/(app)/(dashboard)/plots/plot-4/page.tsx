'use client';

import BackButton from '@llh/components/general/backbutton';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useState } from 'react';
import { FileText } from 'lucide-react';
import PDFPreview from '@llh/components/general/_component/pdfPreview';
import Previews from '@llh/components/general/_component/Previews';

export default function Page() {
    const [file, setFile] = useState<File[]>([]);
    const [privateFile, setPrivateFile] = useState<File[]>([]);
    const router = useRouter();

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, documentType?: string, index?: number) => {
        console.log({ file });
        const fileList = e.target.files;
        if (!fileList) return;
        const fileArray = Array.from(fileList);
        console.log({ fileArray });
        if (typeof index === 'number') {
            console.log({ index });

            const updateFn = documentType === 'public' ? setFile : setPrivateFile;

            updateFn((prev) => {
                const updated = [...prev];
                updated[index] = fileArray[0];
                return updated;
            });
        } else {
            const updateFn = documentType === 'public' ? setFile : setPrivateFile;
            updateFn((prev) => [...prev, ...fileArray]);
        }
    };

    const removeFile = (index: number, documentType?: string) => {
        const remainingFiles = file.filter((el) => el !== file[index]);
        const updateFn = documentType === 'public' ? setFile : setPrivateFile;

        updateFn([...remainingFiles]);
    };

    return (
        <div className="px-10">
            <BackButton isArrow={true} title="Add New Plots" isBadge={false} />
            <div className="my-9">
                <p className="text-[12px] font-semibold">3/ 4: Plot informations</p>
            </div>
            {/* <input id="fileInput" hidden type="file" accept="pdf" multiple onChange={() => {}} /> */}

            {/* Public document container */}
            <p>Public documents</p>
            <div className="flex flex-wrap gap-5 shrink-0 my-2 mb-5">
                {/* upload landed property */}
                <input
                    id="fileUpdatePublic"
                    hidden
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={(e) => handleFileUpload(e, 'public')}
                />
                <label htmlFor="fileUpdatePublic">
                    <div className="border border-dashed border-[#B8C4CE] w-50 h-40 cursor-pointer flex flex-col justify-center items-center p-5 text-center rounded-[5px]">
                        <Image src={'/images/upload.svg'} alt="upload document" width={30} height={30} />
                        <span className="text-[12px] ">Upload all Land public document.</span>
                        <span className="text-[8px]">Max file size 5MB</span>
                    </div>
                </label>

                {/* landed property preview */}
                <Previews
                    handleFileUpload={handleFileUpload}
                    removeFile={removeFile}
                    file={file}
                    documentType="public"
                />
            </div>

            {/* private document container */}
            <p className="">Private documents</p>
            <div className="flex flex-wrap gap-5 shrink-0 ">
                {/* upload landed property */}
                <input
                    id="fileUpdatePrivate"
                    hidden
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={handleFileUpload}
                />

                <label htmlFor="fileUpdatePrivate">
                    <div className="border border-dashed border-[#B8C4CE] w-50 h-40 cursor-pointer flex flex-col justify-center items-center p-5 text-center rounded-[5px]">
                        <Image src={'/images/upload.svg'} alt="upload document" width={30} height={30} />
                        <span className="text-[12px] ">Upload all Land Private document.</span>
                        <span className="text-[8px]">Max file size 5MB</span>
                    </div>
                </label>

                {/* landed property preview */}
                <Previews
                    handleFileUpload={handleFileUpload}
                    removeFile={removeFile}
                    file={privateFile}
                    documentType="private"
                />
            </div>
            <div>
                <button
                    onClick={() => {
                        router.push('/plots/plot-5');
                    }}
                    className="w-40 hover:opacity-80 cursor-pointer bg-Green_primary text-[18px] py-2 mt-20 rounded-[5px] text-white"
                >
                    Continue
                </button>
            </div>
        </div>
    );
}
