'use client';
import React, { useState } from 'react';
import { Input } from '@packages/ui';
import { Button } from '@packages/ui';
import { useMutation } from 'react-query';
import { toast } from 'sonner';
import { IconLoader2 } from '@tabler/icons-react';
import { createOrUpdateAgentOnboarding } from '@llh/queries/agentOnboarding';

interface Director1BankDetailsFormProps {
    setStep: React.Dispatch<React.SetStateAction<number>>;
}

interface Director1BankDetailsData {
    director1BankName: string;
    director1AccountNumber: string;
    director1AccountHolderName: string;
}

export const Director1BankDetailsForm: React.FC<Director1BankDetailsFormProps> = ({ setStep }) => {
    const [form, setForm] = useState<Director1BankDetailsData>({
        director1BankName: '',
        director1AccountNumber: '',
        director1AccountHolderName: ''
    });

    const [errors, setErrors] = useState<Partial<Record<keyof Director1BankDetailsData, string>>>({});

    const update = (key: keyof Director1BankDetailsData, value: string) => {
        setForm((prev) => ({ ...prev, [key]: value }));
        if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

    const validate = () => {
        const e: Partial<Record<keyof Director1BankDetailsData, string>> = {};
        if (!form.director1BankName.trim()) e.director1BankName = 'Required';
        if (!form.director1AccountNumber.trim()) e.director1AccountNumber = 'Required';
        else if (!/^\d{10}$/.test(form.director1AccountNumber)) e.director1AccountNumber = 'Account number must be 10 digits';
        if (!form.director1AccountHolderName.trim()) e.director1AccountHolderName = 'Required';
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const mutation = useMutation(
        async (data: Director1BankDetailsData) => {
            const payload = {
                director1BankName: data.director1BankName,
                director1AccountNumber: data.director1AccountNumber,
                director1AccountHolderName: data.director1AccountHolderName
            };
            return await createOrUpdateAgentOnboarding(payload);
        },
        {
            onSuccess: () => {
                toast.success('Director 1 bank details saved successfully');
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
                value={form.director1BankName}
                onChange={(e) => update('director1BankName', e.target.value)}
            />
            {errors.director1BankName && <p className="text-sm text-red-500 -mt-2">{errors.director1BankName}</p>}

            <div>
                <Input
                    label="Account Number"
                    placeholder="0123456789"
                    value={form.director1AccountNumber}
                    onChange={(e) => update('director1AccountNumber', e.target.value)}
                />
                {errors.director1AccountNumber && <p className="text-sm text-red-500 mt-1">{errors.director1AccountNumber}</p>}
                {!errors.director1AccountNumber && !form.director1AccountNumber && (
                    <p className="text-sm text-gray-500 mt-1">Account number must be 10 digits</p>
                )}
            </div>

            <Input
                label="Account Holder's Name"
                placeholder="John Doe"
                value={form.director1AccountHolderName}
                onChange={(e) => update('director1AccountHolderName', e.target.value)}
            />
            {errors.director1AccountHolderName && <p className="text-sm text-red-500 -mt-2">{errors.director1AccountHolderName}</p>}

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
