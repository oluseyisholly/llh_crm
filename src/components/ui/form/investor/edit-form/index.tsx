'use client';

import React, { HTMLAttributes, useEffect, useState } from 'react';
import { Button, Input } from '@packages/ui';

import { useCountryStateSelectors } from '@llh/components/_shared/containers/country-select/country';
import { Dict } from '@packages/types';
import { InvestorNameSpace } from '@llh/_shared/namespace/investor';
import { toast } from 'sonner';
import { useMutation, useQueryClient } from 'react-query';
import { updateInvestor } from '@llh/queries/investor';
import { useRouter } from 'next/navigation';
import { IInvestor } from '@llh/types/types';
import { LLHSelect } from '@packages/ui/select-new';

interface EditInvestorFormProps extends HTMLAttributes<HTMLDivElement> {
    type: string;
    investor?: InvestorNameSpace.Investor;
    error?: Dict;
    data: IInvestor | null;
    image: string;
}

const EditInvestorForm = ({ type, investor, data, image }: EditInvestorFormProps) => {
    const router = useRouter();
    const queryClient = useQueryClient();

    const mutation = useMutation(updateInvestor, {
        onSuccess: () => {
            queryClient.invalidateQueries('investor');
            router.back();
        },
        onError: (e: Error) => {
            toast.error(e.message);
        }
    });

    const [country, setCountry] = useState(data?.country);
    const [city, setCity] = useState('');
    const [code, setCode] = useState('');

    const { countryOptions, stateOptions, setSelectedCountry, phoneCodes } = useCountryStateSelectors({
        defaultCountry: investor?.country,
        defaultState: investor?.city
    });

    const onCountryChange = (value: string) => {
        const selected = countryOptions.find((option) => option.value === value) || null;
        setSelectedCountry(selected);
    };

    useEffect(() => {
        if (data?.country) {
            setCountry(data.country);
            const selected = countryOptions.find((option) => option.label === data.country) || null;
            setSelectedCountry(selected);
        }
    }, [data]);

    useEffect(() => {
        if (country) {
            setCity(data?.city || '');
        }
    }, [country, data?.city]);

    useEffect(() => {
        setCode((prev) => (!prev ? data?.meta?.countryCode : ''));
    }, [data?.meta?.countryCode]);

    const handleCountryChange = (value: string) => {
        const prop = countryOptions.find((country) => country.label === value);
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

        const values = {
            id: data?.id,
            firstName,
            lastName,
            email,
            phoneNumber,
            countryCode,
            ...(country && { country }),
            ...(city && { city }),
            ...(image && { profileImage: image }),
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
        <form onSubmit={handleFormSubmit} className="grid gap-5 mt-10 *:w-[400px] *:h-[54px]">
            {type === 'corporate' && (
                <>
                    <Input
                        label="Company Name"
                        name="companyName"
                        type="text"
                        className="space-y-2 w-full"
                        placeholder="Company Name"
                        defaultValue={data?.meta?.company?.name}
                    />
                    <Input
                        label="RC Number"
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
                label="First Name"
                name="firstName"
                className="space-y-2 w-full"
                placeholder="First Name"
                defaultValue={data?.firstName}
            />
            <Input
                type="text"
                label="Last Name"
                name="lastName"
                className="space-y-2 w-full"
                placeholder="Last Name"
                defaultValue={data?.lastName}
            />
            <Input
                name="email"
                type="email"
                label="Email Address"
                className="space-y-2 w-full"
                placeholder="Email Address"
                defaultValue={data?.email}
            />
            {type === 'corporate' && (
                <Input
                    name="companyAddress"
                    label="Company Address"
                    type="string"
                    className="space-y-2 w-full"
                    placeholder="Company Address"
                    defaultValue={data?.meta?.company?.address}
                />
            )}

            <LLHSelect
                label="Country"
                name="country"
                onChange={(e) => {
                    handleCountryChange(e.target.value);
                    setCountry(e.target.value);
                }}
                value={country}
                options={countryOptions.map((country) => ({ label: country.label, value: country.label }))}
            />

            <LLHSelect
                label="State"
                name="state"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                options={stateOptions.map((state) => ({ label: state.label, value: state.label }))}
            />

            <div className="flex gap-1 w-full">
                <LLHSelect
                    label="Code"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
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
                    defaultValue={data?.phoneNumber}
                />
            </div>

            <Button
                type="submit"
                className={`cursor-pointer w-40 bg-Green_primary text-[18px] h-[50px] rounded-[8px] text-white ${
                    mutation.isLoading ? 'opacity-50 animate-pulse' : ''
                }`}
            >
                {mutation.isLoading ? 'Saving...' : 'Edit Investor'}
            </Button>
        </form>
    );
};

export default EditInvestorForm;
