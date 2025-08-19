'use client';

import { Fragment, useState } from 'react';
import { IoIosAdd } from 'react-icons/io';
import { useRouter } from 'next/navigation';
import Form from 'next/form';
import Image from 'next/image';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@packages/select';

import BackButton from '@llh/components/general/backbutton';
import { Calendar22 } from '@packages/date-picker2';
import { Textarea } from '@packages/textarea';
import { Input } from '@packages/input';
import { propertyOptions } from '@llh/_shared/mockdata';

export default function Page() {
    const [startDate, setStartDate] = useState<Date | undefined>();

    const inputValues = {
        district: '',
        phase: '',
        landuse: '',
        density: '',
        preference: '',
        sqauremeter: '',
        numberOfPlot: '',
        price: '',
        description: '',
        qualities: ''
    };
    const [formValue, setFormValue] = useState(inputValues);
    const [isPlot, setPlot] = useState(true);
    const router = useRouter();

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
                    className="grid gap-5 *:w-[300px] mt-5 sm:grid-cols-2"
                >
                    <div hidden>
                        <input type="text" name="phase" value={formValue.phase} onChange={() => {}} />
                        <input type="text" name="district" value={formValue.district} onChange={() => {}} />
                        <input type="text" name="land-use" value={formValue.landuse} onChange={() => {}} />
                        <input type="text" name="density" value={formValue.density} onChange={() => {}} />
                        <input type="text" name="preference" value={formValue.preference} onChange={() => {}} />
                        <input type="text" name="square-meter" value={formValue.sqauremeter} onChange={() => {}} />
                        <input type="text" name="square-meter" value={formValue.numberOfPlot} onChange={() => {}} />
                        <input type="text" name="square-meter" value={formValue.price} onChange={() => {}} />
                        <input type="text" name="square-meter" value={formValue.description} onChange={() => {}} />
                        <input type="text" name="square-meter" value={formValue.qualities} onChange={() => {}} />
                    </div>

                    {/* Phase */}
                    <Select defaultValue="" onValueChange={(value) => setFormValue({ ...formValue, phase: value })}>
                        <SelectTrigger className="w-full py-[23px] ">
                            <SelectValue placeholder="Phase" />
                        </SelectTrigger>
                        <SelectContent>
                            {propertyOptions.phase.map((value, index) => (
                                <Fragment key={index}>
                                    <SelectItem value={`${value}`}>{value}</SelectItem>
                                </Fragment>
                            ))}
                        </SelectContent>
                    </Select>

                    {/* Reclamation Start Date */}
                    <div className="relative">
                        <Image
                            src={'/images/calendar-2.svg'}
                            alt="calendar"
                            width={20}
                            height={20}
                            className="absolute top-[50%] translate-y-[-50%] right-5"
                        />
                        <Calendar22
                            showIcon={false}
                            onValueChange={setStartDate}
                            htmlFor=""
                            placeholder=""
                            className="py-[22px] justify-start border-black/10 shadow-none"
                        />
                    </div>

                    {/* districts */}
                    <Select defaultValue="" onValueChange={(value) => setFormValue({ ...formValue, district: value })}>
                        <SelectTrigger className="w-full py-[23px] ">
                            <SelectValue placeholder="Districts" />
                        </SelectTrigger>
                        <SelectContent>
                            {propertyOptions.district.map((value, index) => (
                                <Fragment key={index}>
                                    <SelectItem value={value}>{value}</SelectItem>
                                </Fragment>
                            ))}
                        </SelectContent>
                    </Select>

                    {/* Completion time date */}
                    <div className="relative">
                        <Image
                            src={'/images/calendar-2.svg'}
                            alt="calendar"
                            width={20}
                            height={20}
                            className="absolute top-[50%] translate-y-[-50%] right-5"
                        />
                        <Calendar22
                            showIcon={false}
                            placeholder=""
                            onValueChange={() => {}}
                            htmlFor=""
                            className="py-[22px] justify-start border-black/10 shadow-none"
                        />
                    </div>

                    {/* density */}
                    <Select defaultValue="" onValueChange={(value) => setFormValue({ ...formValue, density: value })}>
                        <SelectTrigger className="w-full py-[23px] ">
                            <SelectValue placeholder="Density" />
                        </SelectTrigger>
                        <SelectContent>
                            {propertyOptions.density.map((value, index) => (
                                <Fragment key={index}>
                                    <SelectItem value={`${value}`}>{value}</SelectItem>
                                </Fragment>
                            ))}
                        </SelectContent>
                    </Select>

                    {/* construction permissible form */}
                    <div className="relative">
                        <Image
                            src={'/images/calendar-2.svg'}
                            alt="calendar"
                            width={20}
                            height={20}
                            className="absolute top-[50%] translate-y-[-50%] right-5"
                        />
                        <Calendar22
                            showIcon={false}
                            placeholder=""
                            onValueChange={() => {}}
                            htmlFor=""
                            className="py-[22px] justify-start border-black/10 shadow-none"
                        />
                    </div>

                    {/* land use */}
                    <Select defaultValue="" onValueChange={(value) => setFormValue({ ...formValue, landuse: value })}>
                        <SelectTrigger className="w-full py-[23px] ">
                            <SelectValue placeholder="Land Use" />
                        </SelectTrigger>
                        <SelectContent>
                            {propertyOptions.landuse.map((value, index) => (
                                <Fragment key={index}>
                                    <SelectItem value={`${value}`}>{value}</SelectItem>
                                </Fragment>
                            ))}
                        </SelectContent>
                    </Select>

                    <Textarea
                        onChange={(e) => setFormValue({ ...formValue, description: e.target.value })}
                        className="  resize-none h-[150px] sm:h-full sm:row-span-2 "
                        placeholder="Description"
                    />

                    {/* preference */}
                    <Select
                        defaultValue=""
                        onValueChange={(value) => setFormValue({ ...formValue, preference: value })}
                    >
                        <SelectTrigger className=" w-full py-[23px]">
                            <SelectValue placeholder="Land Preference" />
                        </SelectTrigger>
                        <SelectContent>
                            {propertyOptions.preference.map((value, index) => (
                                <Fragment key={index}>
                                    <SelectItem value={`${value}`}>{value}</SelectItem>
                                </Fragment>
                            ))}
                        </SelectContent>
                    </Select>

                    <Input
                        onChange={(e) => setFormValue({ ...formValue, numberOfPlot: e.target.value })}
                        className="w-full py-[23px]"
                        placeholder="Number of Plots"
                    />

                    {/* Qualities */}
                    <Input
                        onChange={(e) => setFormValue({ ...formValue, qualities: e.target.value })}
                        className=" w-full py-[23px]"
                        placeholder="Qualities"
                    />

                    {/* price of plots */}
                    <Input
                        onChange={(e) => setFormValue({ ...formValue, price: e.target.value })}
                        className=" w-full py-[23px]"
                        placeholder="Price per Plot"
                    />

                    <div className="w-full ">
                        <button
                            className="w-full py-2 border-2 border-Green_primary flex items-center text-[18px] justify-center gap-3 rounded-[8px] text-Green_primary"
                            type="submit"
                            onClick={() => {}}
                        >
                            <IoIosAdd className="text-[25px]" />
                            <span>Add Qualities</span>
                        </button>
                    </div>
                </Form>
            </div>

            {/* continue button */}
            <button
                onClick={() => {
                    router.push('/plot/plot-3');
                }}
                className=" hover:opacity-80 cursor-pointer w-40 bg-Green_primary text-[18px] py-2 mt-20 rounded-[5px] text-white"
            >
                Continue
            </button>
        </div>
    );
}
