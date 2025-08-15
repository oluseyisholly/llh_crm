'use client';

import { Fragment, useState } from 'react';
import { IoIosAdd } from 'react-icons/io';
import { useSearchParams, useRouter } from 'next/navigation';
import { PropertyOption, propertyOptions } from '../page';
import Form from 'next/form';
import Image from 'next/image';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@packages/select';

import BackButton from '@llh/components/general/backbutton';
import { Calendar22 } from '@packages/date-picker2';
import { Textarea } from '@packages/textarea';
import { Input } from '@packages/input';

export type ModifiedPropertyOption = Omit<PropertyOption, 'squaremeter' | 'preference'> & {
    // landSize: string[];
    landPreference: string[];
};

const modifiedPropertyOption: ModifiedPropertyOption = {
    phase: ['Phase 1', 'Phase 2', 'Phase 3'],
    district: ['Community Hub', 'Lagoon Views', 'Ikoyi Central', 'Towns Greens', 'Crystal Core', 'Marina Creek'],
    landuse: ['Office', 'Restaurant'],
    density: ['High', 'Low', 'Medium'],
    landPreference: ['Standard']
};

export default function Page() {
    // const [calendarOpen, setCalendarOpen] = useState(false);
    const [startDate, setStartDate] = useState<Date | undefined>();
    const [openCalendarIndex, setOpenCalendarIndex] = useState<number | null>(null);
    // const [isPlot, setPlot] = useState(true);

    const inputValues = {
        district: '',
        phase: '',
        landuse: '',
        density: '',
        landPreference: '',
        landSize: '',
        numberOfPlot: '',
        price: '',
        description: '',
        reclaimationDate: null,
        completionDate: null,
        startDate: null
        // qualities: ''
    };
    const [formValue, setFormValue] = useState(inputValues);
    const handleDates = (date: Date | undefined, prop: string) => {
        console.log({ prop });
        console.log({ date });
        const updatedValues = { ...formValue };
        console.log({ updatedValues });
        updatedValues[prop] = date && new Date(date).toISOString();
        setFormValue(updatedValues);
        setOpenCalendarIndex(null);
    };

    const router = useRouter();

    const searchParams = useSearchParams();
    const defaultPhase = searchParams.get('phase') || '';
    // const defaultDistrict = searchParams.get('district') || '';
    // const defaultLandUse = searchParams.get('landuse') || '';
    // const defaultDensity = searchParams.get('density') || '';
    // const defaultPreference = searchParams.get('preference') || '';
    // const defaultSquaremeter = searchParams.get('square-meter') || '';

    const handleSubmit = () => {
        console.log('Submitted values:', formValue);
        // router.push('/plot');
        // router.push('/plots/plot-3');
    };

    // console.log(defaultDensity, defaultDistrict, defaultLandUse, defaultPreference, defaultSquaremeter, defaultPhase);

    return (
        <div className="px-10">
            <BackButton isArrow={true} title="Add New Plots" isBadge={false} />
            <div className="mt-9">
                {/*  */}
                <p className="text-[12px] font-semibold">1 / 4: Plot informations</p>

                <Form
                    action={(data: FormData) => {
                        console.log(data.get('qualities'));
                    }}
                    className="grid gap-5 *:w-full *:max-w-[300px]  mt-5 grid-col-1 sm:grid-cols-2"
                >
                    {/* <div hidden>
                        <input type="text" name="phase" value={formValue.phase} onChange={() => {}} />
                        <input type="text" name="district" value={formValue.district} onChange={() => {}} />
                        <input type="text" name="land-use" value={formValue.landuse} onChange={() => {}} />
                        <input type="text" name="density" value={formValue.density} onChange={() => {}} />
                        <input type="text" name="preference" value={formValue.preference} onChange={() => {}} />
                        <input type="text" name="square-meter" value={formValue.sqauremeter} onChange={() => {}} />
                        <input type="text" name="numberOfPlot" value={formValue.numberOfPlot} onChange={() => {}} />
                        <input type="text" name="pricePerPlot" value={formValue.price} onChange={() => {}} />
                        <input type="text" name="description" value={formValue.description} onChange={() => {}} />
                        <input type="text" name="square-meter" value={formValue.qualities} onChange={() => {}} />
                    </div> */}

                    <div className="flex flex-col w-full  gap-5">
                        {/* Phase */}
                        {Object.keys(modifiedPropertyOption).map((prop, i) => (
                            <Select
                                defaultValue={defaultPhase}
                                onValueChange={(value) => setFormValue({ ...formValue, [prop]: value })}
                                key={i}
                            >
                                <SelectTrigger className="w-full py-[23px]">
                                    <SelectValue
                                        placeholder={
                                            prop === 'phase'
                                                ? 'Phase'
                                                : prop === 'district'
                                                ? 'District'
                                                : prop === 'landuse'
                                                ? 'Land Use'
                                                : prop === 'density'
                                                ? 'Density'
                                                : 'Land Preference'
                                        }
                                        className="placeholder:!text-[#979da6]"
                                    />
                                </SelectTrigger>
                                <SelectContent>
                                    {modifiedPropertyOption[prop].map((value: string, index: number) => (
                                        <Fragment key={index}>
                                            <SelectItem value={`${value}`}>{value}</SelectItem>
                                        </Fragment>
                                    ))}
                                </SelectContent>
                            </Select>
                        ))}

                        <Input
                            onChange={(e) => setFormValue({ ...formValue, landSize: e.target.value })}
                            className="w-full py-[23px] placeholder:text-[#979da6]"
                            placeholder="Land Size in sqm"
                            key={'landSize'}
                        />
                        <Input
                            onChange={(e) => setFormValue({ ...formValue, numberOfPlot: e.target.value })}
                            className="w-full py-[23px] placeholder:text-[#979da6]"
                            placeholder="Number of Plots"
                            key={'number-of-plots'}
                            type="number"
                        />

                        {/* price of plots */}
                        <Input
                            onChange={(e) => setFormValue({ ...formValue, price: e.target.value })}
                            className=" w-full py-[23px] placeholder:text-[#979da6]"
                            placeholder="Price per Plot"
                        />
                    </div>

                    <div className="flex flex-col w-full gap-5">
                        {/* Reclamation Start Date */}
                        {/* // Use an index to track which calendar is open */}
                        {dates.map((property, i) => (
                            <div
                                className="relative border rounded-sm border-black/10 cursor-pointer"
                                onClick={() => setOpenCalendarIndex(i)} // Track which calendar was clicked
                                key={i}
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
                                    onValueChange={(selectedDate) => {
                                        const inputField =
                                            property === 'Reclaimation Start Date'
                                                ? 'reclaimationDate'
                                                : property === 'Completion'
                                                ? 'completionDate'
                                                : 'startDate';
                                        setStartDate(selectedDate); // Update your state
                                        handleDates(selectedDate, inputField); // Close after selection
                                    }}
                                    htmlFor=""
                                    placeholder={property}
                                    className="py-[22px] justify-start border-none shadow-none"
                                    open={openCalendarIndex === i} // Only open the clicked calendar
                                    onOpenChange={(open) => {
                                        if (!open) setOpenCalendarIndex(null); // Handle close
                                    }}
                                />
                            </div>
                        ))}

                        {/* Description */}
                        <Textarea
                            onChange={(e) => setFormValue({ ...formValue, description: e.target.value })}
                            className="  resize-none h-[100px] sm:row-span-7 placeholder:text-[#979da6] "
                            placeholder="Description"
                        />
                        {/* <Input
                            onChange={(e) => setFormValue({ ...formValue, qualities: e.target.value })}
                            className=" w-full py-[23px]"
                            placeholder="Qualities"
                        /> */}
                        {/* <div className=" w-full">
                            <button
                                className="w-full py-2 border-2 border-Green_primary flex items-center text-[18px] justify-center gap-3 rounded-[8px] text-Green_primary"
                                type="submit"
                                onClick={() => {}}
                            >
                                <IoIosAdd className="text-[25px]" />
                                <span>Add Qualities</span>
                            </button>
                        </div> */}
                    </div>
                </Form>
            </div>

            {/* continue button */}
            <button
                onClick={handleSubmit}
                className=" hover:opacity-80 cursor-pointer w-40 bg-Green_primary text-[18px] py-2 mt-20 rounded-[5px] text-white"
            >
                Continue
            </button>
        </div>
    );
}

const dates: string[] = ['Reclaimation Start Date', 'Completion', 'Construction Permissible from'];
const dropdowns: string[] = ['Phase', 'Districts', 'Density', 'Land Use', 'Land Preference', 'Land Size'];
