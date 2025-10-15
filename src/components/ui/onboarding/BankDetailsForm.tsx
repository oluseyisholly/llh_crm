'use client';
import React, { useState } from 'react';
import { Input } from '@packages/ui';
import { Button } from '@packages/ui';
import { useMutation } from 'react-query';
import { toast } from 'sonner';
import { IconLoader2 } from '@tabler/icons-react';
import { createOrUpdateAgentOnboarding } from '@llh/queries/agentOnboarding';

interface BankDetailsFormProps {
    setStep: React.Dispatch<React.SetStateAction<number>>;
}

interface BankDetailsData {
    bankName: string;
    accountNumber: string;
    accountHolderName: string;
}

export const BankDetailsForm: React.FC<BankDetailsFormProps> = ({ setStep }) => {
    const [form, setForm] = useState<BankDetailsData>({
        bankName: '',
        accountNumber: '',
        accountHolderName: ''
    });

    const [errors, setErrors] = useState<Partial<Record<keyof BankDetailsData, string>>>({});

    const update = (key: keyof BankDetailsData, value: string) => {
        setForm((prev) => ({ ...prev, [key]: value }));
        if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

    const validate = () => {
        const e: Partial<Record<keyof BankDetailsData, string>> = {};
        if (!form.bankName.trim()) e.bankName = 'Required';
        if (!form.accountNumber.trim()) e.accountNumber = 'Required';
        else if (!/^\d{10}$/.test(form.accountNumber)) e.accountNumber = 'Account number must be 10 digits';
        if (!form.accountHolderName.trim()) e.accountHolderName = 'Required';
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const mutation = useMutation(
        async (data: BankDetailsData) => {
            const payload = {
                bankName: data.bankName,
                accountNumber: data.accountNumber,
                accountHolderName: data.accountHolderName
            };
            return await createOrUpdateAgentOnboarding(payload);
        },
        {
            onSuccess: () => {
                toast.success('Bank details saved successfully');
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
                    Your documents are encrypted and kept strictly confidential. They will only be used to verify your identity in line with regulatory requirements.
                </p>
            </div>

            <Input
                label="Bank Name"
                placeholder="First Bank of Nigeria"
                value={form.bankName}
                onChange={(e) => update('bankName', e.target.value)}
            />
            {errors.bankName && <p className="text-sm text-red-500 -mt-2">{errors.bankName}</p>}

            <div>
                <Input
                    label="Account Number"
                    placeholder="0123456789"
                    value={form.accountNumber}
                    onChange={(e) => update('accountNumber', e.target.value)}
                />
                {errors.accountNumber && <p className="text-sm text-red-500 mt-1">{errors.accountNumber}</p>}
                {!errors.accountNumber && !form.accountNumber && (
                    <p className="text-sm text-gray-500 mt-1">Account number must be 10 digits</p>
                )}
            </div>

            <Input
                label="Account Holder's Name"
                placeholder="John Doe"
                value={form.accountHolderName}
                onChange={(e) => update('accountHolderName', e.target.value)}
            />
            {errors.accountHolderName && <p className="text-sm text-red-500 -mt-2">{errors.accountHolderName}</p>}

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

