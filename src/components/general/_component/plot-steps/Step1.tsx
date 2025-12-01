'use client';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@packages/select';
import Form from 'next/form';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Fragment, useEffect, useState } from 'react';
import { PropertyOption } from '../types/property';

import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import BackButton from '@llh/components/general/backbutton';
import { updateLastResponse, updateSubDistrictForm } from '@llh/redux/slices/plot';
import { useAppDispatch, useAppSelector } from '@llh/redux/store';
import { useGetSingleDistrictQuery, useGetSingleSubdistrictQuery } from '@llh/services';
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
    // console.log({ id });
    const dispatch = useAppDispatch();
    const subDistrictForm = useAppSelector((state) => state.plot.subDistrictForm) as PlotNameSpace.ISubDistrict;
    const existingSubdistrictData = useAppSelector((state) => state.plot.lastResponse) as PlotNameSpace.ISubDistrict;
    const subDistrictData = id ? existingSubdistrictData : subDistrictForm;
    const { data, isLoading, isError } = useGetSingleSubdistrictQuery({ id: id as string }, { skip: !id });

    const [openCalendarIndex, setOpenCalendarIndex] = useState<number | null>(null);

    const { districtId } = useAppSelector((state) => state.plot);
    const { data: districtData, isLoading: loadingDistrictData } = useGetSingleDistrictQuery({ id: districtId });

    const [districtValue, setDistrictValue] = useState({
        name: '',
        // phase: [] as string[],
        landUse: [] as string[],
        density: [] as string[],
        landPreference: [] as string[]
    });
    // update local state when districtData changes
    useEffect(() => {
        if (!loadingDistrictData && districtData?.data) {
            // console.log({ data });
            setDistrictValue({
                name: districtData.data.name || '',
                // phase: [districtData.data.phase],
                landUse: districtData.data.landUse || [],
                density: districtData.data.density || [],
                landPreference: districtData.data.landPreference || []
            });
        }
    }, [loadingDistrictData, data]);

    const [formValue, setFormValue] = useState(() => ({
        district: subDistrictData?.district || '',
        // phase: subDistrictData?.districtData?.phase || '',
        landUse: subDistrictData?.landUse || '',
        density: subDistrictData?.density || '',
        landPreference: subDistrictData?.landPreference || '',
        pricePerSqm: subDistrictData?.pricePerSqm || undefined,
        reclaimationStartDate: subDistrictData?.reclaimationStartDate,
        completionDate: subDistrictData?.completionDate,
        constructionStartDate: subDistrictData?.constructionStartDate,
        description: subDistrictData?.description || '',
        plotType: subDistrictData?.plotType || [],
        districtId: subDistrictData?.districtId || '',
        totalSqm: subDistrictData?.totalSqm || undefined,
        availableSqm: subDistrictData?.availableSqm || undefined
    }));

    // update local state when districtData changes
    useEffect(() => {
        if (!isLoading && data?.data) {
            setFormValue((prev) => ({
                ...prev,
                district: prev.district || data.data.district || districtValue.name || '',
                // phase: prev.phase || data.data.districtData?.phase || districtValue.phase?.[0] || '',
                landUse: prev.landUse || data.data.landUse || '',
                density: prev.density || data.data.density || '',
                landPreference: prev.landPreference || data.data.landPreference || '',
                pricePerSqm: prev.pricePerSqm ?? data.data.pricePerSqm,
                reclaimationStartDate: prev.reclaimationStartDate || data.data.reclaimationStartDate,
                completionDate: prev.completionDate || data.data.completionDate,
                constructionStartDate: prev.constructionStartDate || data.data.constructionStartDate,
                description: prev.description || data.data.description || '',
                plotType: prev.plotType.length > 0 ? prev.plotType : data.data.plotType || [],
                districtId: prev.districtId || data.data.districtId || districtId || '',
                totalSqm: prev.totalSqm ?? data.data.totalSqm,
                availableSqm: prev.availableSqm ?? data.data.availableSqm
            }));
        }
    }, [isLoading, data, districtValue, districtId]);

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
        const formValueWithoutId = { ...formValue, districtId, district: districtValue.name };

        if (id) {
            console.log('with');
            dispatch(updateLastResponse(formValue as any));
        }
        if (!id) {
            console.log('witout');
            dispatch(updateSubDistrictForm(formValueWithoutId as any));
        }
        toast.success('Your plot details have been saved!');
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
                        {Object.keys(districtValue || {})
                            .filter((prop) => prop !== 'name')
                            .map((prop, i) => {
                                console.log(`${prop} value: `, formValue[prop]);
                                return (
                                    <div className="relative bg-white " key={i}>
                                        <Select
                                            key={i}
                                            value={formValue[prop] || subDistrictData?.[prop] || ''}
                                            onValueChange={(value) => setFormValue({ ...formValue, [prop]: value })}
                                        >
                                            <SelectTrigger className="w-full py-[23px]">
                                                <SelectValue className="placeholder:!text-[#979da6]" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {Array.isArray(districtValue[prop]) &&
                                                    districtValue[prop].map((value: string, index: number) => (
                                                        <Fragment key={index}>
                                                            <SelectItem value={value}>{value}</SelectItem>
                                                        </Fragment>
                                                    ))}
                                            </SelectContent>
                                        </Select>
                                        <label
                                            className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                                                formValue[prop] || subDistrictData?.[prop]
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
                                                : prop === 'landPreference'
                                                ? 'Land Preference'
                                                : 'Density'}
                                        </label>
                                        <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                                    </div>
                                );
                            })}

                        {/* price of plots */}
                        <div className=" bg-white relative">
                            <Input
                                value={
                                    formValue.pricePerSqm?.toLocaleString() ||
                                    subDistrictData?.pricePerSqm?.toLocaleString() ||
                                    ''
                                }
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
                                    formValue?.pricePerSqm || subDistrictData?.pricePerSqm
                                        ? 'top-1 text-xs text-gray-400'
                                        : 'top-1/2 -translate-y-1/2 text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-gray-600'
                                }`}
                            >
                                Price Per Sqm (N)
                            </label>
                        </div>

                        {/* TotalSqm */}
                        <div className=" relative">
                            <Input
                                value={
                                    formValue?.totalSqm?.toLocaleString() ||
                                    subDistrictData?.totalSqm?.toLocaleString() ||
                                    undefined
                                }
                                onChange={(e) => {
                                    // Remove commas and other non-digit characters
                                    const cleanValue = e.target.value.replace(/[^\d]/g, '');

                                    // Only update if it's a valid number or empty string
                                    if (cleanValue === '' || !isNaN(Number(cleanValue))) {
                                        setFormValue({
                                            ...formValue,
                                            totalSqm: cleanValue === '' ? undefined : parseInt(cleanValue, 10)
                                        });
                                    }
                                }}
                                className="w-full py-[23px] placeholder:text-[#979da6]"
                                type="text"
                            />
                            <label
                                className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                                    formValue?.totalSqm || subDistrictData?.totalSqm
                                        ? 'top-1 text-xs text-gray-400'
                                        : 'top-1/2 -translate-y-1/2 text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-gray-600'
                                }`}
                            >
                                Total Square Meters (sqm)
                            </label>
                        </div>

                        {/* available Sqm */}
                        <div className=" relative">
                            <Input
                                value={
                                    formValue.availableSqm?.toLocaleString() ||
                                    subDistrictData?.availableSqm?.toLocaleString()
                                }
                                onChange={(e) => {
                                    // Remove commas and other non-digit characters
                                    const cleanValue = e.target.value.replace(/[^\d]/g, '');

                                    // Only update if it's a valid number or empty string
                                    if (cleanValue === '' || !isNaN(Number(cleanValue))) {
                                        setFormValue({
                                            ...formValue,
                                            availableSqm: cleanValue === '' ? undefined : parseInt(cleanValue, 10)
                                        });
                                    }
                                }}
                                className="w-full py-[23px] placeholder:text-[#979da6]"
                                type="text"
                            />
                            <label
                                className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                                    formValue?.availableSqm || subDistrictData?.availableSqm
                                        ? 'top-1 text-xs text-gray-400'
                                        : 'top-1/2 -translate-y-1/2 text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-gray-600'
                                }`}
                            >
                                Available Sqm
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
                            const dateValue =
                                formValue[field] || subDistrictData?.[field]
                                    ? new Date((formValue[field] as string) || subDistrictData[field])
                                    : undefined;

                            // Ensure it's a valid date
                            const isValidDate = dateValue instanceof Date && !isNaN(dateValue.getTime());
                            const displayValue = isValidDate ? dateValue : undefined;

                            return (
                                <div
                                    key={i}
                                    className="relative border rounded-sm border-black/10 cursor-pointer  bg-white"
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
                                            formValue[field] || subDistrictData?.[field]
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
                                value={formValue.description || subDistrictData?.description}
                                onChange={(e) => setFormValue({ ...formValue, description: e.target.value })}
                                className="resize-none h-[120px] pt-5 sm:row-span-7 placeholder:text-[#979da6]"
                            />
                            <label
                                className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                                    formValue.description || subDistrictData?.description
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
                        {(formValue.plotType.length > 0 ? formValue.plotType : subDistrictData?.plotType || []).map(
                            (type, index) => (
                                <div
                                    key={`plotType-${index}`}
                                    className="relative max-w-[300px] flex items-center gap-2 mb-6 "
                                >
                                    <div className="relative flex-1">
                                        <div className="flex border rounded items-center pr-10 bg-white">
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
                                                formValue.plotType.length > 0 ||
                                                (subDistrictData?.plotType?.length ?? 0) > 0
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
                            )
                        )}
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
