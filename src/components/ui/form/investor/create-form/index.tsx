'use client';

import React, { HTMLAttributes, useState } from 'react';
import {
    Button,
    Form,
    FormControl,
    FormField,
    FormItem,
    Input,
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from '@packages/ui';

import { useCountryStateSelectors } from '@llh/components/_shared/containers/country-select/country';
import { useForm } from 'react-hook-form';
import { createInvestorFormValidationSchema } from './validation';
import { zodResolver } from '@hookform/resolvers/zod';
import z from 'zod';
import { Dict } from '@packages/types';
import { InvestorNameSpace } from '@llh/_shared/namespace/investor';

interface CreateInvestorFormProps extends HTMLAttributes<HTMLDivElement> {
    isLoading: boolean;
    handleSubmit: (payload: Dict) => void;
    type: string;
    investor?: InvestorNameSpace.Investor;
    error?: Dict;
}

const CreateInvestorForm = ({ handleSubmit, isLoading, type, investor }: CreateInvestorFormProps) => {
    const [open, setOpen] = useState(false);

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

    const form = useForm<z.infer<typeof createInvestorFormValidationSchema>>({
        resolver: zodResolver(createInvestorFormValidationSchema),
        defaultValues: {
            firstName: '',
            lastName: '',
            email: '',
            phoneNumber: '',
            city: '',
            country: '',
            password: ''
        }
    });

    const handleFormSubmit = (values: z.infer<typeof createInvestorFormValidationSchema>) => {
        handleSubmit(values);
    };

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(handleFormSubmit)}
                className="grid gap-5 mt-10 *:w-[400px] *:h-[54px] *:cursor-pointer"
            >
                {type === 'corporate' && (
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
                )}
                <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                        <FormItem className="w-full h-12">
                            <FormControl>
                                <Input placeholder="First Name" className="h-12" {...field} />
                            </FormControl>
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                        <FormItem className="w-full h-12">
                            <FormControl>
                                <Input placeholder="Last Name" className="h-12" {...field} />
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
                                <Input placeholder="Email Address" type="email" className="h-12" {...field} />
                            </FormControl>
                        </FormItem>
                    )}
                />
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

                <Button
                    disabled={isLoading}
                    type="submit"
                    className="opacity-50 cursor-pointer w-40 bg-Green_primary text-[18px] h-[50px] rounded-[8px] text-white"
                >
                    Save Changes
                </Button>
            </form>
        </Form>
    );
};

export default CreateInvestorForm;
