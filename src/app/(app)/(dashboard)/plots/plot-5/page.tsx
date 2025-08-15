'use client';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../../../../packages/select';
import Form from 'next/form';
import Image from 'next/image';
import { IoIosAdd } from 'react-icons/io';
import { useRouter } from 'next/navigation';
import BackButton from '@llh/components/general/backbutton';
import { Input } from '@packages/ui';
import React, { useState } from 'react';

interface IPaymentTerms {
    percentage: string;
    terms: string;
}

export default function Page() {
    const router = useRouter();
    const [formValues, setFormValues] = useState<IPaymentTerms[]>([{ percentage: '', terms: '' }]);

    const handleInputChange = (index: number, field: keyof IPaymentTerms, value: string) => {
        const updatedValues = [...formValues];
        updatedValues[index] = {
            ...updatedValues[index],
            [field]: value
        };
        setFormValues(updatedValues);
    };

    const handleAddTerm = () => {
        setFormValues([...formValues, { percentage: '', terms: '' }]);
    };

    const handleSubmit = () => {
        console.log('Submitted values:', formValues);
        // router.push('/plot');
    };

    return (
        <div className="px-10">
            <BackButton isArrow={true} title="Add New Plots" isBadge={false} />
            <div className="my-9">
                <p className="text-[12px] font-semibold">4/ 4: Payment Terms</p>
            </div>

            <Form action={() => {}}>
                {formValues.map((term, index) => (
                    <div
                        key={index}
                        className="grid grid-col-1 sm:grid-cols-[200px_1fr] gap-3 sm:gap-5 sm:pr-30 mb-7 sm:mb-5 "
                    >
                        <div className=" w-full  py-4 border rounded-md flex items-center px-4 justify-between">
                            <div className="relative w-full">
                                <Input
                                    value={term.percentage}
                                    onChange={(e) => handleInputChange(index, 'percentage', e.target.value)}
                                    name={`percentage-${index}`}
                                    className="peer placeholder-transparent w-full border-none shadow-none text-base max-w-[100px] focus:outline-none bg-transparent pt-2"
                                    placeholder=""
                                />
                                <label
                                    className={`
                                                    absolute left-0 -top-2 text-[#c7c9cd] text-base
                                                    transition-all duration-200
                                                    peer-placeholder-shown:text-base
                                                    peer-placeholder-shown:text-[#979da6]
                                                    peer-placeholder-shown:top-1
                                                    peer-focus:-top-2
                                                    peer-focus:text-sm peer-focus:text-[#c7c9cd] peer-focus:font-semibold
                                                    ${term.percentage ? '-top-1 text-sm' : ''}
                                                `}
                                >
                                    Percentage
                                </label>
                            </div>
                            <Image src={'/images/percentage-square.png'} alt="percentage" width={20} height={20} />
                        </div>

                        <Select value={term.terms} onValueChange={(value) => handleInputChange(index, 'terms', value)}>
                            <SelectTrigger className="w-full !py-6 cursor-pointer !h-max max-w-[480px] sm:min-w-[250px] relative">
                                <SelectValue placeholder="Select Terms" />
                            </SelectTrigger>
                            <SelectContent>
                                {terms.map((data, i) => (
                                    <SelectItem className="cursor-pointer" value={data} key={i}>
                                        {data}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                ))}

                <div>
                    <button
                        onClick={handleAddTerm}
                        type="button"
                        className="w-35 border-2 border-[#008080] text-[16px] py-2 mt-10 rounded-[8px] text-Green_primary flex justify-center cursor-pointer"
                    >
                        <IoIosAdd className="text-[25px]" />
                        Add Terms
                    </button>
                </div>
            </Form>

            <div>
                <button
                    onClick={handleSubmit}
                    type="button"
                    className="w-35 text-white bg-Green_primary text-[16px] py-[10] mt-40 rounded-[8px] flex justify-center cursor-pointer hover:opacity-80"
                >
                    Add Project
                </button>
            </div>
        </div>
    );
}

const terms: string[] = ['1st Term', '2nd Term', '3rd Term', '4th Term'];
