// 'use client';

// import { Fragment, useEffect, useState } from 'react';
// import { useSearchParams, useRouter } from 'next/navigation';
// import { PropertyOption } from '../types/property';
// import Form from 'next/form';
// import Image from 'next/image';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@packages/select';

// import BackButton from '@llh/components/general/backbutton';
// import { Calendar22 } from '@packages/date-picker2';
// import { Textarea } from '@packages/textarea';
// import { Input } from '@packages/input';
// import { useAppDispatch, useAppSelector } from '@llh/redux/store';
// import { updateFormData } from '@llh/redux/slices/plot';
// import { PlotNameSpace } from '@llh/_shared/namespace/plot';

// export type ModifiedPropertyOption = Omit<PropertyOption, 'sizeSqm'> & {
//     landPreference: string[];
// };

// const modifiedPropertyOption: ModifiedPropertyOption = {
//     phase: ['Phase 1', 'Phase 2', 'Phase 3'],
//     district: ['Community Hub', 'Lagoon Views', 'Ikoyi Central', 'Towns Greens', 'Crystal Core', 'Marina Creek'],
//     landUse: ['Office', 'Restaurant'],
//     density: ['High', 'Low', 'Medium'],
//     landPreference: ['Standard', 'Exclusive']
// };

// const dates: string[] = ['Reclaimation Start Date', 'Completion', 'Construction Permissible from'];

// export default function PlotStepOne() {
//     const dispatch = useAppDispatch();
//     const router = useRouter();
//     const searchParams = useSearchParams();
//     const pid = searchParams.get('pid');

//     const savedFormValues = useAppSelector((state) => state.plot.formData);
//     const plotToBeUpdatedValues = useAppSelector((state) => state.plot.lastResponse) as PlotNameSpace.Plot;
//     const currentPlotData = pid ? plotToBeUpdatedValues : savedFormValues;
//     const [openCalendarIndex, setOpenCalendarIndex] = useState<number | null>(null);

//     const [formValue, setFormValue] = useState<PlotNameSpace.Plot>({
//         district: '',
//         phase: '',
//         landUse: '',
//         density: '',
//         landPreference: '',
//         sizeSqm: undefined,
//         numberOfPlots: undefined,
//         pricePerPlot: undefined,
//         description: '',
//         reclaimationStartDate: null,
//         completionDate: null,
//         constructionStartDate: null,
//         status: '',
//         images: [],
//         publicDocuments: [],
//         offerDocuments: [],
//         paymentTerms: []
//     });

//     //Always merge DB values + Redux values (Redux overrides)
//     useEffect(() => {
//         if (pid && plotToBeUpdatedValues) {
//             setFormValue({ ...plotToBeUpdatedValues, ...savedFormValues });
//         } else if (savedFormValues) {
//             setFormValue(savedFormValues);
//         }
//     }, [pid, plotToBeUpdatedValues, savedFormValues]);

//     const handleDates = (date: Date | undefined, prop: string) => {
//         setFormValue((prev) => ({
//             ...prev,
//             [prop]: date ? new Date(date).toISOString() : null
//         }));
//         setOpenCalendarIndex(null);
//     };

//     const handleSubmit = () => {
//         console.log({ formValue });
//         dispatch(updateFormData(formValue));
//         if(pid) {
//             router.push(`/plots/update/step-2?pid=${pid}`)
//         } else {
//             router.push('/plots/add/step-2')
//         }
//     };

//     return (
//         <div className="px-10">
//             <BackButton
//                 isArrow={true}
//                 title={pid ? `Update ${currentPlotData.phase}, ${currentPlotData.district} Plot` : 'Add New Plot'}
//                 isBadge={false}
//             />

//             <div className="mt-9">
//                 <p className="text-[12px] font-semibold">1 / 4: Plot informations</p>

//                 <Form
//                     action={(data: FormData) => {
//                         console.log(data.get('qualities'));
//                     }}
//                     className="grid gap-5 *:w-full *:max-w-[300px] mt-5 grid-col-1 sm:grid-cols-2"
//                 >
//                     {/* Select fields */}
//                     <div className="flex flex-col w-full gap-5">
//                         {Object.keys(modifiedPropertyOption).map((prop, i) => (
//                             <Select
//                                 key={i}
//                                 value={formValue[prop] || currentPlotData[prop]}
//                                 onValueChange={(value) => setFormValue({ ...formValue, [prop]: value })}
//                             >
//                                 <SelectTrigger className="w-full py-[23px]">
//                                     <SelectValue
//                                         placeholder={
//                                             prop === 'phase'
//                                                 ? 'Phase'
//                                                 : prop === 'district'
//                                                 ? 'District'
//                                                 : prop === 'landUse'
//                                                 ? 'Land Use'
//                                                 : prop === 'density'
//                                                 ? 'Density'
//                                                 : 'Land Preference'
//                                         }
//                                         className="placeholder:!text-[#979da6]"
//                                     />
//                                 </SelectTrigger>
//                                 <SelectContent>
//                                     {modifiedPropertyOption[prop].map((value: string, index: number) => (
//                                         <Fragment key={index}>
//                                             <SelectItem value={value}>{value}</SelectItem>
//                                         </Fragment>
//                                     ))}
//                                 </SelectContent>
//                             </Select>
//                         ))}

//                         {/* land size */}
//                         <Input
//                             value={formValue.sizeSqm || currentPlotData.sizeSqm || ''}
//                             onChange={(e) => setFormValue({ ...formValue, sizeSqm: Number(e.target.value) })}
//                             className="w-full py-[23px] placeholder:text-[#979da6]"
//                             placeholder="Land Size in sqm"
//                             type="number"
//                         />

//                         {/* number of plots */}
//                         <Input
//                             value={formValue.numberOfPlots || currentPlotData.numberOfPlots || ''}
//                             onChange={(e) =>
//                                 setFormValue({
//                                     ...formValue,
//                                     numberOfPlots: Number(e.target.value)
//                                 })
//                             }
//                             className="w-full py-[23px] placeholder:text-[#979da6]"
//                             placeholder="Number of Plots"
//                             type="number"
//                         />

//                         {/* price of plots */}
//                         <Input
//                             value={formValue.pricePerPlot || currentPlotData.pricePerPlot || ''}
//                             onChange={(e) =>
//                                 setFormValue({
//                                     ...formValue,
//                                     pricePerPlot: Number(e.target.value)
//                                 })
//                             }
//                             className="w-full py-[23px] placeholder:text-[#979da6]"
//                             placeholder="Price per Plot"
//                             type="number"
//                         />
//                     </div>

//                     {/* Dates + description */}
//                     <div className="flex flex-col w-full gap-5">
//                         {dates.map((property, i) => {
//                             const field =
//                                 property === 'Reclaimation Start Date'
//                                     ? 'reclaimationStartDate'
//                                     : property === 'Completion'
//                                     ? 'completionDate'
//                                     : 'constructionStartDate';

//                             return (
//                                 <div
//                                     key={i}
//                                     className="relative border rounded-sm border-black/10 cursor-pointer"
//                                     onClick={() => setOpenCalendarIndex(i)}
//                                 >
//                                     <Image
//                                         src={'/images/calendar-2.svg'}
//                                         alt="calendar"
//                                         width={20}
//                                         height={20}
//                                         className="absolute top-[50%] translate-y-[-50%] right-5"
//                                     />
//                                     <Calendar22
//                                         showIcon={false}
//                                         onValueChange={(selectedDate) => handleDates(selectedDate, field)}
//                                         value={
//                                             formValue[field]
//                                                 ? new Date(formValue[field] as string)
//                                                 : currentPlotData[field]
//                                                 ? new Date(currentPlotData[field] as string)
//                                                 : undefined
//                                         }
//                                         htmlFor=""
//                                         placeholder={property}
//                                         className="py-[22px] justify-start border-none shadow-none hover:!bg-transparent"
//                                         open={openCalendarIndex === i}
//                                         onOpenChange={(open) => {
//                                             if (!open) setOpenCalendarIndex(null);
//                                         }}
//                                     />
//                                 </div>
//                             );
//                         })}

//                         <Textarea
//                             value={formValue.description || currentPlotData.description}
//                             onChange={(e) => setFormValue({ ...formValue, description: e.target.value })}
//                             className="resize-none h-[100px] sm:row-span-7 placeholder:text-[#979da6]"
//                             placeholder="Description"
//                         />
//                     </div>
//                 </Form>
//             </div>

//             <button
//                 onClick={handleSubmit}
//                 className="hover:opacity-80 cursor-pointer w-40 bg-Green_primary text-[18px] py-2 mt-20 rounded-[5px] text-white"
//             >
//                 Continue
//             </button>
//         </div>
//     );
// }
