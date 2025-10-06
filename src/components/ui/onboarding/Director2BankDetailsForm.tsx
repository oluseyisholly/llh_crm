'use client';
import React, { useState } from 'react';
import { Input } from '@packages/ui';
import { Button } from '@packages/ui';
import { useMutation } from 'react-query';
import { toast } from 'sonner';
import { IconLoader2 } from '@tabler/icons-react';
import { createOrUpdateAgentOnboarding } from '@llh/queries/agentOnboarding';

interface Director2BankDetailsFormProps {
    setStep: React.Dispatch<React.SetStateAction<number>>;
}

interface Director2BankDetailsData {
    director2BankName: string;
    director2AccountNumber: string;
    director2AccountHolderName: string;
}

export const Director2BankDetailsForm: React.FC<Director2BankDetailsFormProps> = ({ setStep }) => {
    const [form, setForm] = useState<Director2BankDetailsData>({
        director2BankName: '',
        director2AccountNumber: '',
        director2AccountHolderName: ''
    });

    const [errors, setErrors] = useState<Partial<Record<keyof Director2BankDetailsData, string>>>({});

    const update = (key: keyof Director2BankDetailsData, value: string) => {
        setForm((prev) => ({ ...prev, [key]: value }));
        if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

    const validate = () => {
        const e: Partial<Record<keyof Director2BankDetailsData, string>> = {};
        if (!form.director2BankName.trim()) e.director2BankName = 'Required';
        if (!form.director2AccountNumber.trim()) e.director2AccountNumber = 'Required';
        else if (!/^\d{10}$/.test(form.director2AccountNumber)) e.director2AccountNumber = 'Account number must be 10 digits';
        if (!form.director2AccountHolderName.trim()) e.director2AccountHolderName = 'Required';
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const mutation = useMutation(
        async (data: Director2BankDetailsData) => {
            const payload = {
                director2BankName: data.director2BankName,
                director2AccountNumber: data.director2AccountNumber,
                director2AccountHolderName: data.director2AccountHolderName
            };
            return await createOrUpdateAgentOnboarding(payload);
        },
        {
            onSuccess: () => {
                toast.success('Director 2 bank details saved successfully');
                setStep((prev) => prev + 1);
            },
            onError: (error: Error) => {
                toast.error(error.message);
            }
        }
    );

    const handleSubmit = () => {
        if (!validate()) return;
        mutation.mutate(form);
    };

    const isFormValid = () => Object.values(form).every((v) => typeof v === 'string' && v.trim().length > 0);

    return (
        <form
            className="space-y-4"
            onSubmit={(e) => {
                e.preventDefault();
                handleSubmit();
            }}
        >
            <div className="bg-[#E4ECFF] p-4 rounded-lg mb-6 flex items-center gap-2">
                <img src="/images/security-safe.svg" width={50} height={50} alt="Security Safe" />
                <p className="text-[14px] text-[#1B1E21]">
                    Your data is safe with us — protected by advanced security measures and strict privacy standards.
                </p>
            </div>

            <Input
                label="Bank Name"
                placeholder="First Bank of Nigeria"
                value={form.director2BankName}
                onChange={(e) => update('director2BankName', e.target.value)}
            />
            {errors.director2BankName && <p className="text-sm text-red-500 -mt-2">{errors.director2BankName}</p>}

            <div>
                <Input
                    label="Account Number"
                    placeholder="0123456789"
                    value={form.director2AccountNumber}
                    onChange={(e) => update('director2AccountNumber', e.target.value)}
                />
                {errors.director2AccountNumber && <p className="text-sm text-red-500 mt-1">{errors.director2AccountNumber}</p>}
                {!errors.director2AccountNumber && !form.director2AccountNumber && (
                    <p className="text-sm text-gray-500 mt-1">Account number must be 10 digits</p>
                )}
            </div>

            <Input
                label="Account Holder's Name"
                placeholder="John Doe"
                value={form.director2AccountHolderName}
                onChange={(e) => update('director2AccountHolderName', e.target.value)}
            />
            {errors.director2AccountHolderName && <p className="text-sm text-red-500 -mt-2">{errors.director2AccountHolderName}</p>}

            <Button type="submit" disabled={mutation.isLoading || !isFormValid()} className="w-full bg-[#008080] hover:bg-[#006666]">
                {mutation.isLoading ? (
                    <>
                        <IconLoader2 className="mr-2 h-4 w-4 animate-spin" />
                        Saving...
                    </>
                ) : (
                    'Continue'
                )}
            </Button>
        </form>
    );
};
