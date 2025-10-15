'use client';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@packages/select';
import Form from 'next/form';
import { useRouter, useSearchParams } from 'next/navigation';
import { Fragment, useEffect, useState } from 'react';
import { PropertyOption } from '../types/property';

import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import BackButton from '@llh/components/general/backbutton';
import { updateDistrictForm } from '@llh/redux/slices/plot';
import { useAppDispatch } from '@llh/redux/store';
import { useGetAllPhasesQuery, useGetSingleDistrictQuery } from '@llh/services';
import { Input } from '@packages/input';
import { ChevronDown, X } from 'lucide-react';
import { IoIosAdd } from 'react-icons/io';
import { toast } from 'sonner';
import { Phase } from '@llh/types/types';
import { Textarea } from '@packages/textarea';

export type ModifiedPropertyOption = Omit<PropertyOption, 'sizeSqm'> & {
    landPreference: string[];
};

const dates: string[] = ['Reclaimation Start Date', 'Completion', 'Construction Permissible from'];

export default function StepOne({ slug }: { slug: string }) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const id = searchParams.get('id');
    console.log({ id });
    console.log('district slug: ', slug);
    const dispatch = useAppDispatch();
    // const offerData = useAppSelector((state) => state.plot.lastResponse) as PlotNameSpace.ISubDistrict;
    const { data: phaseData, isLoading: isLoadingPhase } = useGetAllPhasesQuery({});
    const [phase, setPhase] = useState<Phase[] | null>(null);

    useEffect(() => {
        if (!isLoadingPhase && phaseData) {
            // ✅ Data is ready here
            console.log('Phase data:', phaseData);
            setPhase(phaseData.data.edges);
        }
    }, [isLoadingPhase, phaseData]);

    const { data, isLoading, isError } = useGetSingleDistrictQuery({ id: id as string }, { skip: !id });

    // const districtData = useAppSelector((state) => state.plot.districtForm) as PlotNameSpace.IDistrict;

    const [formValue, setFormValue] = useState({
        name: '',
        phase: '',
        landUse: [] as string[],
        density: [] as string[],
        landPreference: [] as string[],
        totalSquareMeters: undefined as number | undefined,
        images: [] as string[],
        status: '' as '' | 'active' | 'inactive',
        description: '' as string
    });

    // update local state when districtData changes
    useEffect(() => {
        if (!isLoading && data?.data) {
            console.log({ data });
            setFormValue({
                name: data.data.name || '',
                phase: data.data.phase || '',
                landUse: data.data.landUse || [],
                density: data.data.density || [],
                landPreference: data.data.landPreference || [],
                totalSquareMeters: data.data.totalSquareMeters,
                images: data.data.images || [],
                status: (data.data as any)?.status || '',
                description: data?.data?.description || ''
            });
        }
    }, [isLoading, data]);

    // -------- DENSITY --------
    const addDensityField = () => {
        setFormValue((prev) => ({ ...prev, density: [...prev.density, ''] }));
    };

    const removeDensityField = (index: number) => {
        setFormValue((prev) => ({
            ...prev,
            density: prev.density.filter((_, i) => i !== index)
        }));
    };

    const updateDensityField = (index: number, value: string) => {
        const newDensity = [...formValue.density];
        newDensity[index] = value;
        setFormValue({ ...formValue, density: newDensity });
    };

    // -------- LAND USE --------
    const addLandUseField = () => {
        setFormValue((prev) => ({ ...prev, landUse: [...prev.landUse, ''] }));
    };

    const removeLandUseField = (index: number) => {
        setFormValue((prev) => ({
            ...prev,
            landUse: prev.landUse.filter((_, i) => i !== index)
        }));
    };

    const updateLandUseField = (index: number, value: string) => {
        const newLandUse = [...formValue.landUse];
        newLandUse[index] = value;
        setFormValue({ ...formValue, landUse: newLandUse });
    };

    // -------- PREFERENCE --------
    const addPreferenceField = () => {
        setFormValue((prev) => ({ ...prev, landPreference: [...prev.landPreference, ''] }));
    };

    const removePreferenceField = (index: number) => {
        setFormValue((prev) => ({
            ...prev,
            landPreference: prev.landPreference.filter((_, i) => i !== index)
        }));
    };

    const updatePreferenceField = (index: number, value: string) => {
        const newPreference = [...formValue.landPreference];
        newPreference[index] = value;
        setFormValue({ ...formValue, landPreference: newPreference });
    };

    // -------- SUBMIT --------
    const handleSubmit = () => {
        if (!formValue.name.trim()) {
            toast.error('District title is required');
            return;
        }
        if (!formValue.phase) {
            toast.error('Phase is required');
            return;
        }
        if (!formValue.totalSquareMeters) {
            toast.error('Total square meters is required');
            return;
        }
        if (!formValue.status) {
            toast.error('Status is required');
            return;
        }
        if (formValue.density.length === 0) {
            toast.error('Density Type is required');
            return;
        }
        if (formValue.landPreference.length === 0) {
            toast.error('Preference Type is required');
            return;
        }
        if (formValue.landUse.length === 0) {
            toast.error('Land Use Type is required');
            return;
        }

        const phaseData = phase?.find((p) => p.title === formValue.phase);
        const cleanedFormValue = {
            ...formValue,
            density: formValue.density.filter((d) => d.trim()),
            landPreference: formValue.landPreference.filter((p) => p.trim()),
            landUse: formValue.landUse.filter((l) => l.trim()),
            phaseId: phaseData?.id
        };

        console.log('cleaned: ', cleanedFormValue);

        dispatch(updateDistrictForm(cleanedFormValue as any));
        toast.success('Your details have been saved!');
        id ? router.push(`/plots/update-district/step-2?id=${id}`) : router.push(`/plots/create-district/step-2`);
    };

    return (
        <div className="px-10">
            <BackButton isArrow={true} title={id ? 'Edit District' : 'Add District'} isBadge={false} />

            <div className="mt-9">
                <p className="text-[12px] font-semibold">1 / 2: District Details</p>

                <Form
                    action={(data: FormData) => {
                        // console.log(data.get('qualities'));
                    }}
                    className=""
                >
                    {/* Select fields */}
                    <div className="grid gap-5 *:w-full *:max-w-[300px] mt-5 grid-col-1 sm:grid-cols-2">
                        <div className="relative">
                            <Select
                                value={formValue.phase}
                                onValueChange={(value) => setFormValue({ ...formValue, phase: value })}
                            >
                                <SelectTrigger className="w-full py-[23px]">
                                    <SelectValue className="placeholder:!text-[#979da6]" />
                                </SelectTrigger>
                                <SelectContent>
                                    <Fragment>
                                        {phase?.map((p, i) => (
                                            <SelectItem key={i} value={p.title}>
                                                {p.title}
                                            </SelectItem>
                                        ))}
                                        {/* <SelectItem value={'Phase 2'}>Phase 2</SelectItem>
                                        <SelectItem value={'Phase 3'}>Phase 3</SelectItem> */}
                                    </Fragment>
                                </SelectContent>
                            </Select>
                            <label
                                className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                                    formValue.phase
                                        ? 'top-1 text-xs text-gray-400'
                                        : 'top-1/2 -translate-y-1/2 text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-gray-600'
                                }`}
                            >
                                Phase
                            </label>
                            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                        </div>

                        {/* District title */}
                        <div className=" relative">
                            <Input
                                value={formValue.name || ''}
                                onChange={(e) => setFormValue({ ...formValue, name: e.target.value })}
                                className="w-full py-[23px] placeholder:text-[#979da6]"
                                type="text"
                            />
                            <label
                                className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                                    formValue.name
                                        ? 'top-1 text-xs text-gray-400'
                                        : 'top-1/2 -translate-y-1/2 text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-gray-600'
                                }`}
                            >
                                District Title
                            </label>
                        </div>

                        {/* totalSquareMeters */}
                        <div className=" relative">
                            <Input
                                value={formValue.totalSquareMeters?.toLocaleString() || ''}
                                onChange={(e) => {
                                    // Remove commas and other non-digit characters
                                    const cleanValue = e.target.value.replace(/[^\d]/g, '');

                                    // Only update if it's a valid number or empty string
                                    if (cleanValue === '' || !isNaN(Number(cleanValue))) {
                                        setFormValue({
                                            ...formValue,
                                            totalSquareMeters: cleanValue === '' ? undefined : parseInt(cleanValue, 10)
                                        });
                                    }
                                }}
                                className="w-full py-[23px] placeholder:text-[#979da6]"
                                type="text"
                            />
                            <label
                                className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                                    formValue.totalSquareMeters
                                        ? 'top-1 text-xs text-gray-400'
                                        : 'top-1/2 -translate-y-1/2 text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-gray-600'
                                }`}
                            >
                                Total Square Meters
                            </label>
                        </div>

                        {/* Status */}
                        <div className="relative">
                            <Select
                                value={formValue.status}
                                onValueChange={(value) =>
                                    setFormValue({ ...formValue, status: value as 'active' | 'inactive' })
                                }
                            >
                                <SelectTrigger className="w-full py-[23px]">
                                    <SelectValue className="placeholder:!text-[#979da6]" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="active">Active</SelectItem>
                                    <SelectItem value="inactive">Inactive</SelectItem>
                                </SelectContent>
                            </Select>
                            <label
                                className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                                    formValue.status
                                        ? 'top-1 text-xs text-gray-400'
                                        : 'top-1/2 -translate-y-1/2 text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-gray-600'
                                }`}
                            >
                                Status
                            </label>
                            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 mt-10 pt-10 border-t border-[#E1E7EC] ">
                        <div>
                            {/* -------- Dynamic Density Fields -------- */}
                            {formValue.density.map((density, index) => (
                                <div
                                    key={`density-${index}`}
                                    className="relative max-w-[300px] flex items-center gap-2 mb-6"
                                >
                                    <div className="relative flex-1">
                                        <Input
                                            type="text"
                                            placeholder=""
                                            value={density}
                                            onChange={(e) => updateDensityField(index, e.target.value)}
                                            className="w-full py-[23px] placeholder:!text-[#979da6]"
                                        />
                                        <label
                                            className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                                                formValue.density
                                                    ? 'top-1 text-xs text-gray-400'
                                                    : 'top-1/2 -translate-y-1/2 text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-gray-600'
                                            }`}
                                        >
                                            Density
                                        </label>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => removeDensityField(index)}
                                        className="p-2 text-gray-400 hover:text-gray-600 border rounded-full hover:bg-gray-100"
                                    >
                                        <X size={16} />
                                    </button>
                                </div>
                            ))}
                            <button
                                onClick={addDensityField}
                                type="button"
                                className="max-w-[240px] w-full border-2 border-[#008080] text-[16px] py-2 mt-6 rounded-[8px] text-Green_primary flex justify-center items-center gap-x-4 cursor-pointer"
                            >
                                <IoIosAdd className="text-[25px]" />
                                Add Density Type
                            </button>
                        </div>

                        <div className="">
                            {/* -------- Dynamic Land Use Fields -------- */}
                            {formValue.landUse.map((landUse, index) => (
                                <div
                                    key={`landuse-${index}`}
                                    className="relative max-w-[300px] flex items-center gap-2 mb-6"
                                >
                                    <div className="relative flex-1">
                                        <Input
                                            type="text"
                                            placeholder=""
                                            value={landUse}
                                            onChange={(e) => updateLandUseField(index, e.target.value)}
                                            className="w-full py-[23px] placeholder:!text-[#979da6]"
                                        />
                                        <label
                                            className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                                                formValue.landUse
                                                    ? 'top-1 text-xs text-gray-400'
                                                    : 'top-1/2 -translate-y-1/2 text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-gray-600'
                                            }`}
                                        >
                                            Land Use
                                        </label>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => removeLandUseField(index)}
                                        className="p-2 border text-gray-400  hover:text-gray-600 rounded-full hover:bg-gray-100"
                                    >
                                        <X size={16} />
                                    </button>
                                </div>
                            ))}
                            <button
                                onClick={addLandUseField}
                                type="button"
                                className="max-w-[240px] w-full border-2 border-[#008080] text-[16px] py-2 mt-6 rounded-[8px] text-Green_primary flex justify-center  items-center gap-x-4  cursor-pointer"
                            >
                                <IoIosAdd className="text-[25px]" />
                                Add LandUse Type
                            </button>
                        </div>

                        <div>
                            {/* -------- Dynamic Preference Fields -------- */}
                            {formValue.landPreference.map((preference, index) => (
                                <div
                                    key={`preference-${index}`}
                                    className="relative max-w-[300px] flex items-center gap-2 mb-6"
                                >
                                    <div className="relative flex-1">
                                        <Input
                                            type="text"
                                            placeholder=""
                                            value={preference}
                                            onChange={(e) => updatePreferenceField(index, e.target.value)}
                                            className="w-full py-[23px] placeholder:!text-[#979da6]"
                                        />
                                        <label
                                            className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                                                formValue.landPreference
                                                    ? 'top-1 text-xs text-gray-400'
                                                    : 'top-1/2 -translate-y-1/2 text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-gray-600'
                                            }`}
                                        >
                                            View
                                        </label>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => removePreferenceField(index)}
                                        className="p-2 border text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
                                    >
                                        <X size={16} />
                                    </button>
                                </div>
                            ))}
                            <button
                                onClick={addPreferenceField}
                                type="button"
                                className="max-w-[240px] w-full border-2 border-[#008080] text-[16px] py-2 mt-6 rounded-[8px] text-Green_primary flex justify-center  items-center gap-x-4  cursor-pointer"
                            >
                                <IoIosAdd className="text-[25px]" />
                                Add View Type
                            </button>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 mt-10 pt-10 border-t border-[#E1E7EC] ">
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
                    <button
                        onClick={handleSubmit}
                        className="hover:opacity-80 cursor-pointer w-40 bg-Green_primary text-[18px] py-2 mt-20 rounded-[5px] text-white"
                    >
                        Continue
                    </button>
                </Form>
            </div>
        </div>
    );
}
