// 'use client';

// import Previews from '@llh/components/general/_component/Previews';
// import BackButton from '@llh/components/general/backbutton';
// import { updateFormData } from '@llh/redux/slices/plot';
// import { useAppDispatch, useAppSelector } from '@llh/redux/store';
// import { deleteFiles, processFiles, uploadMany } from '@packages/utils/fileProcessor';
// import Image from 'next/image';
// import { useRouter, useSearchParams } from 'next/navigation';
// import { useState } from 'react';

// export default function PlotStepThree() {
//     const { plot } = useAppSelector((state) => state);
//     const [file, setFile] = useState<File[] | string[]>(plot.formData.publicDocuments || []);
//     const [privateFile, setPrivateFile] = useState<File[] | string[]>(plot.formData.offerDocuments || []);
//     const router = useRouter();
//     const dispatch = useAppDispatch();
//     const searchParams = useSearchParams();
//     const pid = searchParams.get('pid');

//     const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, documentType?: string, index?: number) => {
//         console.log({ file });
//         const fileList = e.target.files;
//         if (!fileList) return;
//         const fileArray = Array.from(fileList);
//         console.log({ fileArray });
//         if (typeof index === 'number') {
//             console.log({ index });

//             const updateFn = documentType === 'public' ? setFile : setPrivateFile;

//             updateFn((prev: any) => {
//                 const updated = [...prev];
//                 updated[index] = fileArray[0];
//                 return updated;
//             });
//         } else {
//             const updateFn = documentType === 'public' ? setFile : setPrivateFile;
//             updateFn((prev: any) => [...prev, ...fileArray]);
//         }
//     };

//     const removeFile = (index: number, documentType?: string) => {
//         const remainingFiles = file.filter((el) => el !== file[index]) as File[];
//         const updateFn = documentType === 'public' ? setFile : setPrivateFile;

//         updateFn([...remainingFiles]);
//     };

//     const handleContinue = async () => {
//         const publicFinal = await processFiles({
//             currentFiles: file,
//             previousUrls: (plot.formData.publicDocuments as string[]) || [],
//             uploadMany, // assuming this is available in scope
//             onDelete: async (deletedUrls) => {
//                 console.log('Deleted URLs:', deletedUrls);
//                 return await deleteFiles(deletedUrls);
//             }
//         });

//         const privateFinal = await processFiles({
//             currentFiles: privateFile,
//             previousUrls: (plot.formData.offerDocuments as string[]) || [],
//             uploadMany,
//             onDelete: async (deletedUrls) => {
//                 console.log('Deleted URLs:', deletedUrls);
//                 return await deleteFiles(deletedUrls);
//             }
//         });

//         // Save to Redux
//         dispatch(
//             updateFormData({
//                 publicDocuments: publicFinal,
//                 offerDocuments: privateFinal
//             })
//         );

//         if (pid) {
//             router.push(`/plots/update/step-4?pid=${pid}`)
//         } else {
//             router.push('/plots/add/step-4');
//         }
//     };

//     return (
//         <div className="px-10">
//             <BackButton isArrow={true} title="Add New Plots" isBadge={false} />
//             <div className="my-9">
//                 <p className="text-[12px] font-semibold">3/ 4: Plot informations</p>
//             </div>

//             {/* Public document container */}
//             <p>Public documents</p>
//             <div className="flex flex-wrap gap-5 shrink-0 my-2 mb-5">
//                 {/* upload landed property */}
//                 <input
//                     id="fileUpdatePublic"
//                     hidden
//                     type="file"
//                     accept=".pdf,application/pdf"
//                     onChange={(e) => handleFileUpload(e, 'public')}
//                 />
//                 <label htmlFor="fileUpdatePublic">
//                     <div className="border border-dashed border-[#B8C4CE] w-50 h-40 cursor-pointer flex flex-col justify-center items-center p-5 text-center rounded-[5px]">
//                         <Image src={'/images/upload.svg'} alt="upload document" width={30} height={30} />
//                         <span className="text-[12px] ">Upload all Land public document.</span>
//                         <span className="text-[8px]">Max file size 5MB</span>
//                     </div>
//                 </label>

//                 {/* landed property preview */}
//                 <Previews
//                     handleFileUpload={handleFileUpload}
//                     removeFile={removeFile}
//                     file={file}
//                     documentType="public"
//                 />
//             </div>

//             {/* private document container */}
//             <p className="">Private documents</p>
//             <div className="flex flex-wrap gap-5 shrink-0 ">
//                 {/* upload landed property */}
//                 <input
//                     id="fileUpdatePrivate"
//                     hidden
//                     type="file"
//                     accept=".pdf,application/pdf"
//                     onChange={handleFileUpload}
//                 />

//                 <label htmlFor="fileUpdatePrivate">
//                     <div className="border border-dashed border-[#B8C4CE] w-50 h-40 cursor-pointer flex flex-col justify-center items-center p-5 text-center rounded-[5px]">
//                         <Image src={'/images/upload.svg'} alt="upload document" width={30} height={30} />
//                         <span className="text-[12px] ">Upload all Land Private document.</span>
//                         <span className="text-[8px]">Max file size 5MB</span>
//                     </div>
//                 </label>

//                 {/* landed property preview */}
//                 <Previews
//                     handleFileUpload={handleFileUpload}
//                     removeFile={removeFile}
//                     file={privateFile}
//                     documentType="private"
//                 />
//             </div>
//             <div>
//                 <button
//                     onClick={handleContinue}
//                     className="w-40 hover:opacity-80 cursor-pointer bg-Green_primary text-[18px] py-2 mt-20 rounded-[5px] text-white"
//                 >
//                     Continue
//                 </button>
//             </div>
//         </div>
//     );
// }
