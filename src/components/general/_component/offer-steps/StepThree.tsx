'use client';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@packages/select';
import Form from 'next/form';
import Image from 'next/image';
import { IoIosAdd } from 'react-icons/io';
import { useRouter, useSearchParams } from 'next/navigation';
import BackButton from '@llh/components/general/backbutton';
import { Input } from '@packages/ui';
import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '@llh/redux/store';
import { useCreatePlotMutation, useUpdatePlotMutation } from '@llh/services/plot';
import { resetForm } from '@llh/redux/slices/plot';
import { IPaymentTerms } from '@llh/_shared/namespace';
import { ChevronDown } from 'lucide-react';
import OfferDocumentModal from '../../modal/OfferDocumentModal';
import { OfferDocumentData } from '@llh/_shared/_utils/data';

export default function OfferStepThree({ approval }: { approval: string | undefined }) {
    const router = useRouter();
    const dispatch = useAppDispatch();
    const [formValues, setFormValues] = useState<IPaymentTerms[]>([{ percentage: '', term: '' }]);
    const { plot } = useAppSelector((state) => state);
    const [updatePlot, { isLoading: isUpdating, isError: hasErrorUpdating }] = useUpdatePlotMutation();
    const [createPlot, { isLoading: isCreating, isError: hasErrorCreating }] = useCreatePlotMutation();

    const searchParams = useSearchParams();
    const pid = searchParams.get('pid');

    const handleInputChange = (index: number, field: keyof IPaymentTerms, value: string) => {
        const updatedValues = [...formValues];
        updatedValues[index] = {
            ...updatedValues[index],
            [field]: value
        };
        setFormValues(updatedValues);
    };

    const handleAddTerm = () => {
        setFormValues([...formValues, { percentage: '', term: '' }]);
    };

    const handleEdit = () => {
        setShowModal(false);
        // Navigate back to offer steps
        console.log('Navigating back to edit offer...');
    };

    const handleSend = (offerData) => {
        console.log('Sending offer:', offerData);
        // Implement actual PDF generation and sending logic here
    };
    const [showModal, setShowModal] = useState(false);

    const handleSubmit = () => {
        setShowModal(true);
    };

    return (
        <div className="px-10">
            <BackButton isArrow={true} title="Offer Details" isBadge={false} />

            {/* Header */}
            <div className="mt-9  pb-2 mb-6">
                <h2 className="text-lg font-medium text-gray-800">{`${
                    approval ? '2 / 2 : Offer Details' : '3 / 3 : Offer Details'
                }`}</h2>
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
                                    className="peer ps-4 placeholder-transparent w-full border-none shadow-none text-base max-w-[100px] focus:outline-none bg-transparent pt-2"
                                    placeholder=""
                                />
                                <label
                                    className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                                        term.percentage
                                            ? 'top-[-8px] text-xs text-gray-400'
                                            : 'top-1/2 -translate-y-1/2 text-gray-400 peer-focus:top-[-2px] peer-focus:text-xs peer-focus:text-gray-400'
                                    }`}
                                >
                                    Percentage
                                </label>
                                {/* <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" /> */}
                            </div>
                            <Image src={'/images/percentage-square.png'} alt="percentage" width={20} height={20} />
                        </div>

                        <Select value={term.term} onValueChange={(value) => handleInputChange(index, 'term', value)}>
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
                        {/* <label
                            className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                                term.percentage
                                    ? 'top-[-8px] text-xs text-gray-400'
                                    : 'top-1/2 -translate-y-1/2 text-gray-400 peer-focus:top-[-2px] peer-focus:text-xs peer-focus:text-gray-400'
                            }`}
                        >
                            Percentage
                        </label> */}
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
                    Continue
                </button>
            </div>
            {showModal && (
                <OfferDocumentModal
                    isOpen={showModal}
                    onClose={() => setShowModal(false)}
                    onEdit={handleEdit}
                    onSend={handleSend}
                    offerData={OfferDocumentData}
                />
            )}
        </div>
    );
}

const terms: string[] = [
    'Initial Deposit',
    '6 months from reclamation start date',
    '12 months from reclamation start date',
    '18 months from reclamation start date'
];
