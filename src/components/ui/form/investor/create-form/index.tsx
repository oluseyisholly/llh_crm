'use client';

import React, { HTMLAttributes, useState } from 'react';
import { Button, Input, Select, SelectItem, SelectTrigger, SelectValue } from '@packages/ui';

import { useCountryStateSelectors } from '@llh/components/_shared/containers/country-select/country';
import { Dict } from '@packages/types';
import { InvestorNameSpace } from '@llh/_shared/namespace/investor';
import Form from 'next/form';
import { SelectContent } from '@packages/select';

interface CreateInvestorFormProps extends HTMLAttributes<HTMLDivElement> {
    isLoading: boolean;
    handleSubmit: (payload: Dict) => void;
    type: string;
    investor?: InvestorNameSpace.Investor;
    error?: Dict;
}

const CreateInvestorForm = ({ handleSubmit, isLoading, type, investor }: CreateInvestorFormProps) => {
    const [open, setOpen] = useState(false);

    console.log({type});
    const { countryOptions, stateOptions, selectedCountry, selectedState, setSelectedCountry, setSelectedState } =
        useCountryStateSelectors({
            defaultCountry: investor?.country,
            defaultState: investor?.city
        });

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
    };

    const handleFormSubmit = (formData: FormData) => {
        const firstName = formData.get('firstName') as string;
        const lastName = formData.get('lastName') as string;
        const email = formData.get('email') as string;
        const phoneNumber = formData.get('phoneNumber') as string;
        const password = formData.get('password') as string;
        const country = selectedCountry?.label;
        const city = selectedState?.label;
        const data = {
            firstName,
            lastName,
            email,
            phoneNumber,
            password,
            country,
            city,
        }
        console.log(data);
        handleSubmit(data);
    };

    return (
        <Form action={handleFormSubmit} className="grid gap-5 mt-10 *:w-[400px] *:h-[54px]">
            {/* {type === 'corporate' && (
                <>
                    <FormField
                        control={form.control}
                        name="companyName"
                        render={({ field }) => (
                            <FormItem className="w-full h-12">
                                <FormControl>
                                    <Input placeholder="Company Name" className="h-12" {...field} />
                                </FormControl>
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem className="w-full h-12">
                                <FormControl>
                                    <Input placeholder="RC Number" className="h-12" {...field} />
                                </FormControl>
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem className="w-full h-12">
                                <FormControl>
                                    <Input placeholder="Company Address" className="h-12" {...field} />
                                </FormControl>
                            </FormItem>
                        )}
                    />
                </>
            )} */}
            <Input name="firstName" type="text" className="space-y-2 w-full" placeholder="First Name" />
            <Input type="text" name="lastName" className="space-y-2 w-full" placeholder="Last Name" />
            <Input name="email" type="email" className="space-y-2 w-full" placeholder="Email Address" />

            <Select
                    value={selectedCountry?.value ?? ''}
                    onValueChange={handleCountryChange}
                    open={open}
                    onOpenChange={setOpen}
                >
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select Country" className="text-sm" />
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
                        <SelectValue placeholder="Select State" className="placeholder:text-muted-foreground" />
                    </SelectTrigger>
                    <SelectContent>
                        {stateOptions.map((state) => (
                            <SelectItem key={state.value} value={state.value}>
                                {state.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

            <Input name="phoneNumber" type="text" className="space-y-2 w-full" placeholder="Phone Number" />

            <Input name="password" type="password" className="space-y-2 w-full" placeholder="*********" />

            <Button
                type="submit"
                className="cursor-pointer w-40 bg-Green_primary text-[18px] h-[50px] rounded-[8px] text-white"
            >
                {isLoading ? 'Saving...' : 'Save Changes'}
            </Button>
        </Form>
    );
};

export default CreateInvestorForm;
