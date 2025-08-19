'use client';

import React, { HTMLAttributes, useState } from 'react';
import { Button, Form, Input, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@packages/ui';

import { useCountryStateSelectors } from '@llh/components/_shared/containers/country-select/country';
import { useForm } from 'react-hook-form';
import { createInvestorFormValidationSchema } from './validation';
import { zodResolver } from '@hookform/resolvers/zod';
import z from 'zod';
import { Dict } from '@packages/types';
import { InvestorNameSpace } from '@llh/_shared/namespace/investor';
import { useRouter } from 'next/navigation';

interface CreateInvestorFormProps extends HTMLAttributes<HTMLDivElement> {
    isLoading: boolean;
    handleSubmit: (payload: Dict) => void;
    type: 'cooperate' | 'individual';
    investor?: InvestorNameSpace.Investor;
    error?: Dict;
}

const CreateInvestorForm = ({ handleSubmit, isLoading }: CreateInvestorFormProps) => {
    const router = useRouter();
    const [isEditingCountry, setIsEditingCountry] = useState(false);
    const [open, setOpen] = useState(false);

    const { countryOptions, stateOptions, selectedCountry, selectedState, setSelectedCountry, setSelectedState } =
        useCountryStateSelectors({});

    const onCountryChange = (value: string) => {
        const selected = countryOptions.find((option) => option.value === value) || null;
        setSelectedCountry(selected);
    };

    const onStateChange = (value: string) => {
        const selected = stateOptions.find((option) => option.value === value) || null;
        setSelectedState(selected);
    };

    const handleCountryChange = (value: string) => {
        onCountryChange(value);
        setIsEditingCountry(false);
    };

    const form = useForm<z.infer<typeof createInvestorFormValidationSchema>>({
        resolver: zodResolver(createInvestorFormValidationSchema),
        defaultValues: {
            email: '',
            password: ''
        }
    });

    return (
        <Form {...form}>
            <form
                id="edit-investors"
                onSubmit={handleSubmit}
                className="grid gap-5 mt-10 *:w-[400px] *:h-[54px] *:cursor-pointer"
            >
                <Input name="firstName" placeholder="First Name" />
                <Input name="lastName" placeholder="Last Name" />
                <Input name="email" placeholder="Email Address" />
                <Select
                    value={selectedCountry?.value ?? ''}
                    onValueChange={handleCountryChange}
                    open={open}
                    onOpenChange={setOpen}
                >
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Country" className="text-sm" />
                    </SelectTrigger>
                    <SelectContent>
                        {countryOptions.map((country) => (
                            <SelectItem key={country.value} value={country.value}>
                                {country.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <Select value={selectedState?.value ?? ''} onValueChange={onStateChange}>
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="State" className="placeholder:text-muted-foreground" />
                    </SelectTrigger>
                    <SelectContent>
                        {stateOptions.map((state) => (
                            <SelectItem key={state.value} value={state.value}>
                                {state.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Button
                    form="edit-investor"
                    disabled={isLoading}
                    type="submit"
                    className=" opacity-50 hover:scale-110  transition-all cursor-pointer w-40 bg-Green_primary text-[18px] h-[50px] mt-20 rounded-[8px] text-white"
                >
                    Save Changes
                </Button>
            </form>
        </Form>
    );
};

export default CreateInvestorForm;
