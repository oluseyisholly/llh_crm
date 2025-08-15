'use client';
import SearchInput from '@llh/components/search-input';
import { Calendar22 } from '../../../../../packages/date-picker2';
import Image from 'next/image';
import DisplayPlot from '@llh/components/plot/displayPlot';
import Form from 'next/form';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@packages/select';

import { Card, CardContent, CardHeader, CardTitle } from '@packages/card';
import { Label } from '@packages/label';
import { useState } from 'react';
import Dropdown from '@llh/components/general/_component/dropdown';

type statProp = {
    id: string;
    title: string;
    total: string;
};

export type PropertyOption = {
    phase: string[];
    district: string[];
    landuse: string[];
    density: string[];
    preference: string[];
    squaremeter: string[];
    landPreference?: string[];
    lanSize?: string[];
};

export const propertyOptions: PropertyOption = {
    phase: ['Phase 1', 'Phase 2', 'Phase 3'],
    district: ['Community Hub', 'Lagoon Views', 'Ikoyi Central', 'Towns Greens', 'Crystal Core', 'Marina Creek'],
    landuse: ['Office', 'Restaurant'],
    density: ['High', 'Low', 'Medium'],
    preference: ['Standard'],
    squaremeter: ['625sqm']
};

const plotStat: statProp[] = [
    { id: '1', title: 'Availablle Plots', total: '1200' },
    { id: '2', title: 'Sold Part', total: '2560' },
    { id: '3', title: 'Sold Full', total: '500' }
];

export default function Page() {
    const defaultValue = {
        district: '',
        phase: '',
        landuse: '',
        density: '',
        preference: '',
        sqauremeter: ''
    };
    const [formValue, setFormValue] = useState(defaultValue);
    // show the plot property if plot is added otherWise none
    const [isPlot, setPlot] = useState(true);

    return (
        <div className="bg-Green_primary-100/10">
            <section className="flex flex-wrap justify-between items-center ">
                <h1 className="font-semibold text-2xl ">Plots</h1>
                <div className="flex flex-wrap-reverse gap-3.5 justify-end items-center gap-x-3 w-full max-w-[400px]">
                    <SearchInput className="" placeholder="" onChange={() => {}} value="" />
                    <Calendar22 showIcon={true} className="" htmlFor="" placeholder="Date" />
                </div>
            </section>

            <section className="grid mt-6  grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {plotStat.map((stat) => {
                    return (
                        <div key={stat.id} className="rounded-xl border-gray-100">
                            <Card className="rounded-xl  dark:border-white/5 bg-card text-card-foreground border-1 border-[#EDEFF3] transition-all duration-300 ease-in-out transform-gpu hover:scale-95">
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-sm">{stat.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">{stat.total}</div>
                                </CardContent>
                            </Card>
                        </div>
                    );
                })}
            </section>

            {/* Select property info section */}

            <section>
                {/* button  */}
                <div className="w-full flex justify-end my-8">
                    <button
                        className=" bg-Green_primary h-[40px] px-5 text-white text-[16px] rounded-[8px] hover:opacity-80 cursor-pointer"
                        form="add-new-plot"
                        type="submit"
                    >
                        Add New Plots
                    </button>
                </div>

                <Form id="add-new-plot" action="/plot/plot-2">
                    <div hidden>
                        <input type="text" name="phase" value={formValue.phase} onChange={() => {}} />
                        <input type="text" name="district" value={formValue.district} onChange={() => {}} />
                        <input type="text" name="land-use" value={formValue.landuse} onChange={() => {}} />
                        <input type="text" name="density" value={formValue.density} onChange={() => {}} />
                        <input type="text" name="preference" value={formValue.preference} onChange={() => {}} />
                        <input type="text" name="square-meter" value={formValue.sqauremeter} onChange={() => {}} />
                    </div>

                    <div className="grid gap-5 grid-cols-2 sm:flex sm:gap-1 sm:justify-start  sm:gap-x-4 gap-y-2 sm:flex-wrap">
                        <Dropdown property={propertyOptions} />
                    </div>
                </Form>
            </section>

            {/* no post */}
            {!isPlot && (
                <div className="w-full flex flex-col justify-center items-center mx-auto my-[100px]">
                    <Image src={'/images/group-33.png'} alt="" width={100} height={100} />
                    <p className="font-semibold text-[24px]">No Plots Yet</p>
                    <p className="text-[16px] text-[rgba(41,45,50,1)] leading-9">
                        Click the button below to start adding plots.
                    </p>
                    <button
                        className=" bg-Green_primary h-[40px] px-5 mt-1 text-white text-[16px] rounded-[8px] cursor-pointer hover:opacity-80"
                        form="add-new-plot"
                        type="submit"
                    >
                        Add New Plots
                    </button>
                </div>
            )}

            {isPlot && <DisplayPlot src={'/images/property-big.png'} />}
        </div>
    );
}
