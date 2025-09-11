'use client';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@packages/select';
import Form from 'next/form';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Fragment, useState } from 'react';
import { PropertyOption } from '../types/property';

import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import BackButton from '@llh/components/general/backbutton';
import { updateLastResponse } from '@llh/redux/slices/plot';
import { useAppDispatch, useAppSelector } from '@llh/redux/store';
import { Calendar22 } from '@packages/date-picker2';
import { Input } from '@packages/input';
import { Textarea } from '@packages/textarea';
import { ChevronDown, X } from 'lucide-react';
import { IoIosAdd } from 'react-icons/io';
import { toast } from 'sonner';

export type ModifiedPropertyOption = Omit<PropertyOption, 'sizeSqm'> & {
    landPreference: string[];
};

const dates: string[] = ['Reclaimation Start Date', 'Completion', 'Construction Permissible from'];

export default function StepOne({ id }: { slug: string; id: string | undefined }) {
    const router = useRouter();
    console.log({ id });
    const dispatch = useAppDispatch();
    const offerData = useAppSelector((state) => state.plot.lastResponse) as PlotNameSpace.ISubDistrict;

    const modifiedPropertyOption: ModifiedPropertyOption = {
        phase: ['Phase 1', 'Phase 2', 'Phase 3'],
        district: ['Community Hub', 'Lagoon Views', 'Ikoyi Central', 'Towns Greens', 'Crystal Core', 'Marina Creek'],
        landUse: ['Office', 'Restaurant', 'Retail'],
        density: ['High', 'Low', 'Medium'],
        landPreference: ['Standard', 'Exclusive', 'Lagoon View']
    };
    // console.log({ offerData });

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
        plotType: string[];
    }>({
        district: id ? offerData?.district : '',
        phase: id ? (offerData?.districtData?.phase as string) : '',
        landUse: id ? offerData?.landUse : '',
        density: id ? offerData?.density : '',
        landPreference: id ? offerData?.landPreference : '',
        pricePerSqm: id ? offerData?.pricePerSqm : undefined,
        reclaimationStartDate: id ? offerData?.reclaimationStartDate : undefined,
        completionDate: id ? offerData?.completionDate : undefined,
        constructionStartDate: id ? offerData?.constructionStartDate : undefined,
        description: id ? offerData?.description : '',
        plotType: []
    });

    const handleDates = (date: Date | undefined, prop: string) => {
        setFormValue((prev) => ({
            ...prev,
            [prop]: date ? new Date(date).toISOString() : null
        }));
        setOpenCalendarIndex(null);
    };

    // console.log('ffer', offerData);

    // -------- DENSITY --------
    const addPlotTypeField = () => {
        setFormValue((prev) => ({ ...prev, plotType: [...prev.plotType, ''] }));
    };

    const removePlotTypeField = (index: number) => {
        setFormValue((prev) => ({
            ...prev,
            plotType: prev.plotType.filter((_, i) => i !== index)
        }));
    };

    const updatePlotTypeField = (index: number, value: string) => {
        const newPlotType = [...formValue.plotType];

        // Remove non-digit characters
        const cleanValue = value.replace(/[^\d]/g, '');

        newPlotType[index] = cleanValue ? cleanValue + 'sqm' : '';

        setFormValue({ ...formValue, plotType: newPlotType });
    };

    const handleSubmit = () => {
        // console.log({ formValue });
        dispatch(updateLastResponse(formValue as any));
        toast.success('Your offer details have been saved!');
        id ? router.push(`/plots/edit-plot/step-2?id=${id}`) : router.push(`/plots/add-plot/step-2`);
    };

    return (
        <div className="px-10">
            <BackButton isArrow={true} title={id ? 'Edit Plot' : 'Add Plot'} isBadge={false} />

            {/* <div className="mt-9"> */}

            <Form
                action={(data: FormData) => {
                    // console.log(data.get('qualities'));
                }}
                className="mt-9"
            >
                <p className="text-[12px] font-semibold">1 / 3: Plot Details</p>
                <div className="grid gap-5 *:w-full *:max-w-[300px] mt-5 grid-col-1 sm:grid-cols-2">
                    {/* Select fields */}
                    <div className="flex flex-col w-full gap-5">
                        {Object.keys(modifiedPropertyOption).map((prop, i) => (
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
                                        {modifiedPropertyOption[prop].map((value: string, index: number) => (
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
                                        ? 'Land Use'
                                        : prop === 'density'
                                        ? 'Density'
                                        : 'Land Preference'}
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
                    <div className="flex flex-col w-full gap-5">
                        {dates.map((property, i) => {
                            const field =
                                property === 'Reclaimation Start Date'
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
                                    className="relative border rounded-sm border-black/10 cursor-pointer"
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
                                className="resize-none h-[120px] pt-5 sm:row-span-7 placeholder:text-[#979da6]"
                            />
                            <label
                                className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                                    formValue.description
                                        ? 'top-1 text-xs text-gray-400'
                                        : 'top-6 -translate-y-1/2 text-gray-400 peer-focus:top-1 peer-focus:text-xs peer-focus:text-gray-600'
                                }`}
                            >
                                Description
                            </label>
                            {/* <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" /> */}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 mt-10 pt-10 border-t border-[#E1E7EC] ">
                    <div>
                        {/* -------- Dynamic PlotType Fields -------- */}
                        {formValue.plotType.map((type, index) => (
                            <div
                                key={`plotType-${index}`}
                                className="relative max-w-[300px] flex items-center gap-2 mb-6"
                            >
                                <div className="relative flex-1">
                                    <div className="flex border rounded items-center pr-10">
                                        <Input
                                            type="text"
                                            placeholder=""
                                            value={Number(type.replace('sqm', '')).toLocaleString()}
                                            onChange={(e) => updatePlotTypeField(index, e.target.value)}
                                            className="w-full !border-none !outline-0 py-[23px] placeholder:!text-[#979da6]"
                                        />
                                        <p className="text-gray-400">sqm</p>
                                    </div>
                                    <label
                                        className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                                            formValue.plotType.length > 0
                                                ? 'top-1 text-xs text-gray-400'
                                                : 'top-1/2 -translate-y-1/2 text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-gray-600'
                                        }`}
                                    >
                                        {`Type ${index + 1}`}
                                    </label>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => removePlotTypeField(index)}
                                    className="p-2 text-gray-600 hover:text-gray-600  border-2 border-gray-700 rounded-full hover:bg-gray-100"
                                >
                                    <X size={16} />
                                </button>
                            </div>
                        ))}
                        <button
                            onClick={addPlotTypeField}
                            type="button"
                            className="max-w-[188px] w-full border-2 border-[#008080] text-[16px] py-2 mt-6 rounded-[8px] text-Green_primary flex justify-center items-center gap-x-4 cursor-pointer"
                        >
                            <IoIosAdd className="text-[25px]" />
                            Add Plot Type
                        </button>
                    </div>
                </div>
            </Form>
            {/* </div> */}

            <button
                onClick={handleSubmit}
                className="hover:opacity-80 cursor-pointer w-40 bg-Green_primary text-[18px] py-2 mt-20 rounded-[5px] text-white"
            >
                Continue
            </button>
        </div>
    );
}
