import PDFPreview from './pdfPreview';
import Image from 'next/image';
import { FileText } from 'lucide-react';

interface IPreviews {
    file: File[];
    handleFileUpload: (e: React.ChangeEvent<HTMLInputElement>, documentType?: string, index?: number) => void;
    removeFile: (index: number, documentType?: string) => void;
    documentType: string;
}
export default function Previews({ file, handleFileUpload, removeFile, documentType }: IPreviews) {
    return (
        <div className="flex flex-wrap gap-10 rounded-[5px] overflow-x-scroll">
            {file &&
                file.map((property, index) => {
                    const src = URL.createObjectURL(property);
                    const isPDF = property.type === 'application/pdf';

                    return (
                        <div key={index} className="border-2 shrink-0 rounded-[5px] relative">
                            <input
                                id={`fileUpdate${index}`}
                                hidden
                                type="file"
                                accept={documentType === 'image' ? 'image/*' : '.pdf,application/pdf'}
                                onChange={(e) => handleFileUpload(e, documentType, index)}
                            />

                            {isPDF ? (
                                <PDFPreview file={src} />
                            ) : (
                                <div className="border-2 shrink-0 rounded-[5px] relative">
                                    {/* <FileText className="w-10 h-10 text-gray-500" /> */}
                                    <Image
                                        src={src}
                                        alt=""
                                        width={40}
                                        height={30}
                                        className="w-50 h-40 rounded-[5px]"
                                    />
                                </div>
                            )}

                            {/* Edit and Delete buttons remain the same */}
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
