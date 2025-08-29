'use client';

import React, { HTMLAttributes, useState } from 'react';
import { Button, Input, Select, SelectItem, SelectTrigger, SelectValue } from '@packages/ui';

import { useCountryStateSelectors } from '@llh/components/_shared/containers/country-select/country';
import { Dict } from '@packages/types';
import { InvestorNameSpace } from '@llh/_shared/namespace/investor';
import Form from 'next/form';
import { SelectContent } from '@packages/select';
import { toast } from 'sonner';
import { useMutation } from 'react-query';
import { updateInvestor } from '@llh/queries/investor';
import { useRouter } from 'next/navigation';
import { IInvestor } from '@llh/types/types';

interface EditInvestorFormProps extends HTMLAttributes<HTMLDivElement> {
    type: string;
    investor?: InvestorNameSpace.Investor;
    error?: Dict;
    data: IInvestor | null;
    image: string;
}

const EditInvestorForm = ({ type, investor, data, image }: EditInvestorFormProps) => {
    const router = useRouter();
    const [open, setOpen] = useState(false);

    const mutation = useMutation(updateInvestor, {
        onSuccess: () => {
            router.back();
        },
        onError: (e: Error) => {
            toast.error(e.message);
        }
    });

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

        const companyName = formData.get('companyName') as string;
        const rcNumber = formData.get('rcNumber') as string;
        const companyAddress = formData.get('companyAddress') as string;

        const country = selectedCountry?.label;
        const city = selectedState?.label;
        const values = {
            id: data?.id,
            firstName,
            lastName,
            email,
            phoneNumber,
            country,
            ...(image && { profileImage: image }),
            city,
            ...(companyName &&
                type === 'corporate' && {
                    company: {
                        name: companyName,
                        rcNumber,
                        email,
                        address: companyAddress
                    }
                })
        };
        mutation.mutate(values);
    };

    return (
        <Form action={handleFormSubmit} className="grid gap-5 mt-10 *:w-[400px] *:h-[54px]">
            {type === 'corporate' && (
                <>
                    <Input
                    label='Company Name' 
                        name="companyName"
                        type="text"
                        className="space-y-2 w-full"
                        placeholder="Company Name"
                        defaultValue={data?.meta?.company?.name}
                    />
                    <Input
                    label='RC Number' 
                        name="rcNumber"
                        type="text"
                        className="space-y-2 w-full"
                        placeholder="RC Number"
                        defaultValue={data?.meta?.company?.rcNumber}
                    />
                </>
            )}
            <Input
                type="text"
                label='First Name' 
                name="firstName"
                className="space-y-2 w-full"
                placeholder="First Name"
                defaultValue={data?.firstName}
            />
            <Input
                type="text"
                label='Last Name'
                name="lastName"
                className="space-y-2 w-full"
                placeholder="Last Name"
                defaultValue={data?.lastName}
            />
            <Input
                name="email"
                type="email"
                label='Email Address'
                className="space-y-2 w-full"
                placeholder="Email Address"
                defaultValue={data?.email}
            />
            {type === 'corporate' && (
                <Input
                    name="companyAddress"
                    label='Company Address'
                    type="string"
                    className="space-y-2 w-full"
                    placeholder="Company Address"
                    defaultValue={data?.meta?.company?.address}
                />
            )}

            <Select
                value={selectedCountry?.value ?? ''}
                onValueChange={handleCountryChange}
                open={open}
                onOpenChange={setOpen}
                defaultValue={data?.country}
            >
                <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select Country" className="text-sm" />
                </SelectTrigger>
                <SelectContent defaultValue={data?.country}>
                    {countryOptions.map((country) => (
                        <SelectItem key={country.value} value={country.value}>
                            {country.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <Select value={selectedState?.value ?? ''} onValueChange={onStateChange} defaultValue={data?.city}>
                <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select State" className="placeholder:text-muted-foreground" />
                </SelectTrigger>
                <SelectContent defaultValue={data?.city}>
                    {stateOptions.map((state) => (
                        <SelectItem key={state.value} value={state.value}>
                            {state.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>

            <Input
                name="phoneNumber"
                label='Phone Number'
                type="text"
                className="space-y-2 w-full"
                placeholder="Phone Number"
                defaultValue={data?.phoneNumber}
            />

            <Button
                type="submit"
                className={`cursor-pointer w-40 bg-Green_primary text-[18px] h-[50px] rounded-[8px] text-white ${
                    mutation.isLoading ? 'opacity-50 animate-pulse' : ''
                }`}
            >
                {mutation.isLoading ? 'Saving...' : 'Edit Investor'}
            </Button>
        </Form>
    );
};

export default EditInvestorForm;
