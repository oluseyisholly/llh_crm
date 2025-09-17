import PDFPreview from './pdfPreview';
import Image from 'next/image';
import { getFileExtension } from '@packages/utils/fileProcessor';

interface IPreviews {
    file: File[] | string[];
    handleFileUpload: (e: React.ChangeEvent<HTMLInputElement>, documentType?: string, index?: number) => void;
    removeFile: (index: number, documentType?: string) => void;
    documentType: string;
}
export default function Previews({ file, handleFileUpload, removeFile, documentType }: IPreviews) {
    return (
        <div className="flex flex-wrap gap-10 rounded-[5px] overflow-x-scroll">
            {file &&
                file.map((property, index) => {
                    const isFile = property instanceof File;
                    console.log({ isFile, property });
                    const src = isFile ? URL.createObjectURL(property) : property; // remote URL or blob
                    const isPDF = isFile && property.type === 'application/pdf';
                    const isCloudinaryPDF = ['.pdf', '.txt', '.xlsx'].includes(getFileExtension(property));

                    return (
                        <div key={index} className="border-2 shrink-0 rounded-[5px] relative">
                            <input
                                id={`fileUpdate${index}`}
                                hidden
                                type="file"
                                accept={documentType === 'image' ? 'image/*' : '.pdf,application/pdf'}
                                onChange={(e) => handleFileUpload(e, documentType, index)}
                            />

                            {isPDF || isCloudinaryPDF ? (
                                <PDFPreview file={src} />
                            ) : (
                                <Image
                                    src={src}
                                    alt=""
                                    width={40}
                                    height={100}
                                    className="w-50 h-full rounded-[5px] bg-cover bg-center"
                                />
                            )}

                            <label htmlFor={`fileUpdate${index}`}>
                                <div className="bg-white flex justify-center items-center w-9 h-9 rounded-full absolute bottom-3 right-15 cursor-pointer">
                                    <Image src={'/images/edit.png'} width={20} height={20} alt="edit" />
                                </div>
                            </label>
                            <div
                                onClick={() => removeFile(index, documentType)}
                                className="bg-white flex justify-center items-center w-9 h-9 rounded-full absolute bottom-3 right-2 cursor-pointer"
                            >
                                <Image src={'/images/trash.png'} width={20} height={20} alt="trash" />
                            </div>
                        </div>
                    );
                })}
        </div>
    );
}
