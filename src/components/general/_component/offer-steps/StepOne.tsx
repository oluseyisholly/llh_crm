'use client';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@packages/select';
import Form from 'next/form';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Fragment, useEffect, useState } from 'react';
import { PropertyOption } from '../types/property';

import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import BackButton from '@llh/components/general/backbutton';
import { updateLastResponse } from '@llh/redux/slices/plot';
import { useAppDispatch, useAppSelector } from '@llh/redux/store';
import { Calendar22 } from '@packages/date-picker2';
import { Input } from '@packages/input';
import { Textarea } from '@packages/textarea';
import { ChevronDown } from 'lucide-react';
import { toast } from 'sonner';
import { useGetSingleDistrictQuery } from '@llh/services';

export type ModifiedPropertyOption = Omit<PropertyOption, 'sizeSqm'> & {
    landPreference: string[];
};

const dates: string[] = ['Reclamation Start Date', 'Completion', 'Construction Permissible from'];

export default function StepOne() {
    const router = useRouter();
    
    const [districtValue, setDistrictValue] = useState({
        // phase: [] as string[],
        landUse: [] as string[],
        density: [] as string[],
        landPreference: [] as string[]
    });

    const dispatch = useAppDispatch();
    const offerData = useAppSelector((state) => state.plot.lastResponse) as PlotNameSpace.ISubDistrict;
    const { data: districtData, isLoading: loadingDistrictData } = useGetSingleDistrictQuery({
        id: offerData?.districtId || ''
    }, {
        skip: !offerData?.districtId
    });


   
    // console.log({ offerData });

    useEffect(() => {
        if (!loadingDistrictData && districtData?.data) {
            // console.log({ data });
            setDistrictValue({
                // name: districtData.data.name || '',
                // phase: [districtData.data.phase],
                landUse: districtData.data.landUse || [],
                density: districtData.data.density || [],
                landPreference: districtData.data.landPreference || []
            });
        }
    }, [loadingDistrictData]);

    const [openCalendarIndex, setOpenCalendarIndex] = useState<number | null>(null);

    const [formValue, setFormValue] = useState<{
        district: string;
        phase: string;
        landUse: string;
        density: string;
        landPreference: string;
        pricePerSqm: number | undefined;
        reclaimationStartDate: string | undefined;
        completionDate: string | undefined;
        constructionStartDate: string | undefined;
        description: string | undefined;
    }>({
        district: offerData?.district || '',
        phase: offerData?.districtData?.phase || '',
        landUse: offerData?.landUse || '',
        density: offerData?.density || '',
        landPreference: offerData?.landPreference || '',
        pricePerSqm: offerData?.pricePerSqm,
        reclaimationStartDate: offerData?.reclaimationStartDate,
        completionDate: offerData?.completionDate,
        constructionStartDate: offerData?.constructionStartDate,
        description: offerData?.description
    });

    const handleDates = (date: Date | undefined, prop: string) => {
        setFormValue((prev) => ({
            ...prev,
            [prop]: date ? new Date(date).toISOString() : null
        }));
        setOpenCalendarIndex(null);
    };

    console.log('ffer', offerData);

    const handleSubmit = () => {
        // console.log({ formValue });
        dispatch(updateLastResponse(formValue as any));
        toast.success('Your offer details have been saved!');
        router.push(`/plots/create-offer/step-2`);
    };

    return (
        <div className="px-10">
            <BackButton isArrow={true} title="Offer Details" isBadge={false} />

            <div className="mt-9">
                <p className="text-[12px] font-semibold">1 / 3: Offer Details</p>

                <Form
                    action={(data: FormData) => {
                        // console.log(data.get('qualities'));
                    }}
                    className="grid gap-5 *:w-full *:max-w-[300px] mt-5 grid-col-1 sm:grid-cols-2"
                >
                    {/* Select fields */}
                    <div className="flex flex-col w-full gap-5">
                        <div className="relative">
                            <Input
                                value={formValue.phase?.toLocaleString() || ''}
                                className="w-full py-[23px] placeholder:text-[#979da6]"
                                type="text"
                            />
                            <label
                                className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                                    formValue.pricePerSqm
                                        ? 'top-1 text-xs text-gray-400'
                                        : 'top-1/2 -translate-y-1/2 text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-gray-600'
                                }`}
                            >
                                Phase
                            </label>
                        </div>

                        <div className="relative">
                            <Input
                                value={formValue.district?.toLocaleString() || ''}
                                className="w-full py-[23px] placeholder:text-[#979da6]"
                                type="text"
                            />
                            <label
                                className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                                    formValue.pricePerSqm
                                        ? 'top-1 text-xs text-gray-400'
                                        : 'top-1/2 -translate-y-1/2 text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-gray-600'
                                }`}
                            >
                                District
                            </label>
                        </div>

                        {Object.keys(districtValue).map((prop, i) => (
                            <div className="relative" key={i}>
                                <Select
                                    key={i}
                                    value={formValue[prop]}
                                    onValueChange={(value) => setFormValue({ ...formValue, [prop]: value })}
                                >
                                    <SelectTrigger className="w-full py-[23px]">
                                        <SelectValue className="placeholder:!text-[#979da6]" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {districtValue[prop].map((value: string, index: number) => (
                                            <Fragment key={index}>
                                                <SelectItem value={value}>{value}</SelectItem>
                                            </Fragment>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <label
                                    className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                                        formValue[prop]
                                            ? 'top-1 text-xs text-gray-400'
                                            : 'top-1/2 -translate-y-1/2 text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-gray-600'
                                    }`}
                                >
                                    {prop === 'phase'
                                        ? 'Phase'
                                        : prop === 'district'
                                        ? 'District'
                                        : prop === 'landUse'
                                        ? 'Property Type'
                                        : prop === 'density'
                                        ? 'Density'
                                        : 'Amenities'}
                                </label>
                                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                            </div>
                        ))}

                        {/* price of plots */}
                        <div className=" relative">
                            <Input
                                value={formValue.pricePerSqm?.toLocaleString() || ''}
                                onChange={(e) => {
                                    // Remove commas and other non-digit characters
                                    const cleanValue = e.target.value.replace(/[^\d]/g, '');

                                    // Only update if it's a valid number or empty string
                                    if (cleanValue === '' || !isNaN(Number(cleanValue))) {
                                        setFormValue({
                                            ...formValue,
                                            pricePerSqm: cleanValue === '' ? undefined : parseInt(cleanValue, 10)
                                        });
                                    }
                                }}
                                className="w-full py-[23px] placeholder:text-[#979da6]"
                                type="text"
                            />
                            <label
                                className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                                    formValue.pricePerSqm
                                        ? 'top-1 text-xs text-gray-400'
                                        : 'top-1/2 -translate-y-1/2 text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-gray-600'
                                }`}
                            >
                                Price Per Sqm (N)
                            </label>
                        </div>
                    </div>

                    {/* Dates + description */}
                    <div className="flex flex-col w-full gap-5 ">
                        {dates.map((property, i) => {
                            const field =
                                property === 'Reclamation Start Date'
                                    ? 'reclaimationStartDate'
                                    : property === 'Completion'
                                    ? 'completionDate'
                                    : 'constructionStartDate';

                            // Convert the string date to Date object properly
                            const dateValue = formValue[field] ? new Date(formValue[field] as string) : undefined;

                            // Ensure it's a valid date
                            const isValidDate = dateValue instanceof Date && !isNaN(dateValue.getTime());
                            const displayValue = isValidDate ? dateValue : undefined;

                            return (
                                <div
                                    key={i}
                                    className="relative border rounded-sm border-black/10 cursor-pointer bg-white"
                                    onClick={() => setOpenCalendarIndex(i)}
                                >
                                    <Image
                                        src={'/images/calendar-2.svg'}
                                        alt="calendar"
                                        width={20}
                                        height={20}
                                        className="absolute top-[50%] translate-y-[-50%] right-5"
                                    />
                                    <Calendar22
                                        showIcon={false}
                                        onValueChange={(selectedDate) => handleDates(selectedDate as Date, field)}
                                        value={displayValue}
                                        htmlFor=""
                                        placeholder=""
                                        className="py-[22px] text-black justify-start border-none shadow-none hover:!bg-transparent"
                                        open={openCalendarIndex === i}
                                        onOpenChange={(open) => {
                                            if (!open) setOpenCalendarIndex(null);
                                        }}
                                    />

                                    {/* Display the selected date as text if value exists */}
                                    {displayValue && (
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-black pointer-events-none">
                                            {displayValue.toLocaleDateString()}
                                        </span>
                                    )}

                                    <label
                                        className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                                            formValue[field]
                                                ? 'top-1 text-xs text-gray-400'
                                                : 'top-1/2 -translate-y-1/2 text-gray-400'
                                        }`}
                                    >
                                        {property}
                                    </label>
                                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                                </div>
                            );
                        })}
                        <div className="relative">
                            <Textarea
                                value={formValue.description}
                                onChange={(e) => setFormValue({ ...formValue, description: e.target.value })}
                                className="resize-none h-[100px] pt-4 sm:row-span-7 placeholder:text-[#979da6]"
                            />
                            <label
                                className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                                    formValue.description
                                        ? 'top-1 text-xs text-gray-400'
                                        : 'top-1/2 -translate-y-1/2 text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-gray-600'
                                }`}
                            >
                                Description
                            </label>
                            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                </Form>
            </div>

            <button
                onClick={handleSubmit}
                className="hover:opacity-80 cursor-pointer w-40 bg-Green_primary text-[18px] py-2 mt-20 rounded-[5px] text-white"
            >
                CONTINUE
            </button>
        </div>
    );
}
