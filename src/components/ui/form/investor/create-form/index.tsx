'use client';

import React, { HTMLAttributes, useState } from 'react';
import { Button, Input } from '@packages/ui';

import { useCountryStateSelectors } from '@llh/components/_shared/containers/country-select/country';
import { Dict } from '@packages/types';
import { InvestorNameSpace } from '@llh/_shared/namespace/investor';
import { toast } from 'sonner';
import { useMutation } from 'react-query';
import { createInvestor } from '@llh/queries/investor';
import { useRouter } from 'next/navigation';
import { LLHSelect } from '@packages/ui/select-new';

interface CreateInvestorFormProps extends HTMLAttributes<HTMLDivElement> {
    type: string;
    investor?: InvestorNameSpace.Investor;
    error?: Dict;
    image: string;
}

const CreateInvestorForm = ({ type, investor, image }: CreateInvestorFormProps) => {
    const router = useRouter();

    const [country, setCountry] = useState('');

    const mutation = useMutation(createInvestor, {
        onSuccess: () => {
            router.push('/investor');
        },
        onError: (e: Error) => {
            toast.error(e.message);
        }
    });

    const { countryOptions, stateOptions, setSelectedCountry, phoneCodes } = useCountryStateSelectors({
        defaultCountry: investor?.country,
        defaultState: investor?.city
    });

    const onCountryChange = (value: string) => {
        const selected = countryOptions.find((option) => option.value === value) || null;
        setSelectedCountry(selected);
    };

    const handleCountryChange = (value: string) => {
        const prop = countryOptions.find((country) => country.label === value);
        setCountry(value);
        onCountryChange(prop?.value || '');
    };

    const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const firstName = formData.get('firstName') as string;
        const lastName = formData.get('lastName') as string;
        const email = formData.get('email') as string;
        const phoneNumber = formData.get('phoneNumber') as string;
        const countryCode = formData.get('countryCode') as string;

        if (phoneNumber.startsWith('+')) {
            toast.error('Phone Number cannot start with +');
            return;
        }

        const companyName = formData.get('companyName') as string;
        const rcNumber = formData.get('rcNumber') as string;
        const country = formData.get('country') as string;
        const city = formData.get('state') as string;
        const companyAddress = formData.get('companyAddress') as string;

        const data = {
            firstName,
            lastName,
            email,
            phoneNumber,
            country,
            city,
            profileImage: image,
            password: '123456789',
            countryCode,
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
        mutation.mutate(data);
    };

    return (
        <form onSubmit={handleFormSubmit} className="grid gap-5 mt-10 *:w-[400px] *:h-[54px]">
            {type === 'corporate' && (
                <>
                    <Input label="Company Name" name="companyName" type="text" className="space-y-2 w-full" />
                    <Input label="RC Number" name="rcNumber" type="text" className="space-y-2 w-full" />
                </>
            )}
            <Input label="First Name" type="text" name="firstName" className="space-y-2 w-full" />
            <Input label="Last Name" type="text" name="lastName" className="space-y-2 w-full" />
            <Input label="Email Address" name="email" type="email" className="space-y-2 w-full" />
            {type === 'corporate' && (
                <Input label="Company Address" name="companyAddress" type="string" className="space-y-2 w-full" />
            )}

            <LLHSelect
                label="Country"
                name="country"
                onChange={(e) => handleCountryChange(e.target.value)}
                value={country}
                options={countryOptions.map((country) => ({ label: country.label, value: country.label }))}
            />

            <LLHSelect
                label="State"
                name="state"
                options={stateOptions.map((state) => ({ label: state.label, value: state.label }))}
            />

            <div className="flex gap-1 w-full">
                <LLHSelect
                    label="Code"
                    name="countryCode"
                    options={phoneCodes.map((code) => ({
                        label: code.startsWith('+') ? code : `+${code}`,
                        value: code.startsWith('+') ? code : `+${code}`
                    }))}
                />
                <Input
                    label="Phone Number"
                    placeholder="Phone Number"
                    name="phoneNumber"
                    type="number"
                    min={0}
                    className="space-y-2 w-[95%]"
                />
            </div>

            <Button
                type="submit"
                className={`cursor-pointer w-40 bg-Green_primary text-[18px] h-[50px] rounded-[8px] text-white ${
                    mutation.isLoading ? 'opacity-50 animate-pulse' : ''
                }`}
            >
                {mutation.isLoading ? 'Saving...' : 'Add Investor'}
            </Button>
        </form>
    );
};

export default CreateInvestorForm;
