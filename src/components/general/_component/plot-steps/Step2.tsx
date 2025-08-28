// 'use client';

// import BackButton from '@llh/components/general/backbutton';
// import React, { useState } from 'react';
// import Image from 'next/image';
// import { useRouter, useSearchParams } from 'next/navigation';
// import Previews from '@llh/components/general/_component/Previews';
// import { useAppDispatch, useAppSelector } from '@llh/redux/store';
// import { updateFormData } from '@llh/redux/slices/plot';
// import { deleteFiles, processFiles, uploadMany } from '@packages/utils/fileProcessor';

// export default function PlotStepTwo() {
//     const searchParams = useSearchParams();
//     const pid = searchParams.get('pid');
//     const savedFormValues = useAppSelector((state) => state.plot.formData);
//     const plotToBeUpdatedValues = useAppSelector((state) => state.plot.lastResponse?.data);
//     const currentPlotValues = pid ? plotToBeUpdatedValues : savedFormValues;

//     const [file, setFile] = useState<File[] | string[]>(currentPlotValues?.images || []);
//     const router = useRouter();
//     const dispatch = useAppDispatch();

//     const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, _type?: string, index?: number) => {
//         const fileList = e.target.files;

//         if (!fileList) return;

//         const fileArray = Array.from(fileList);
//         if (typeof index === 'number') {
//             setFile((prev: any) => {
//                 const updated = [...prev];
//                 updated[index] = fileArray[0]; // Replace at index
//                 return updated;
//             });
//         } else {
//             // Adding new images
//             setFile((prev: any) => [...prev, ...fileArray]);
//         }
//     };

//     const removeFile = (index: number) => {
//         const remainingFiles = file.filter((el) => el !== file[index]) as File[];
//         setFile([...remainingFiles]);
//     };

//     const handleContinue = async () => {
//         const finalUrls = await processFiles({
//             currentFiles: file,
//             previousUrls: (currentPlotValues?.images as string[]) || [],
//             uploadMany,
//             onDelete: async (deletedUrls) => {
//                 console.log('Deleted URLs:', deletedUrls);
//                 return await deleteFiles(deletedUrls);
//             }
//         });

//         // Save to Redux
//         dispatch(updateFormData({ images: finalUrls }));

//         if (pid) {
//             router.push(`/plots/update/step-3?pid=${pid}`)
//         } else {
//             router.push('/plots/add/step-3');
//         }
//         console.log('Final URLs:', finalUrls);
//     };

//     return (
//         <div className="px-10">
//             <BackButton isArrow={true} title="Add New Plots" isBadge={false} />
//             <div className="my-9">
//                 <p className="text-[12px] font-semibold">2/ 4: Plot informations</p>
//             </div>

//             {/* container */}
//             <div className=" flex flex-wrap gap-10">
//                 {/* upload landed property */}
//                 <input id="fileInput" hidden type="file" accept="image/*" multiple onChange={handleFileUpload} />

//                 <label htmlFor="fileInput">
//                     <div className="border border-dashed border-[#B8C4CE] w-50 h-40 cursor-pointer flex flex-col justify-center items-center p-5 text-center rounded-[5px]">
//                         <Image src={'/images/upload.svg'} alt="upload document" width={30} height={30} />
//                         <span className="text-[12px] ">Upload all Land property photos</span>
//                         <span className="text-[8px]">Max file size 5MB</span>
//                     </div>
//                 </label>

//                 <Previews
//                     handleFileUpload={handleFileUpload}
//                     removeFile={removeFile}
//                     file={file}
//                     documentType="image"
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
