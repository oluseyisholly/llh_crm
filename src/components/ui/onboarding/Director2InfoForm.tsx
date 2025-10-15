'use client';
import React, { useState } from 'react';
import { Input } from '@packages/ui';
import { Button } from '@packages/ui';
import { useMutation } from 'react-query';
import { toast } from 'sonner';
import { IconLoader2 } from '@tabler/icons-react';
import { createOrUpdateAgentOnboarding } from '@llh/queries/agentOnboarding';

interface Director2InfoFormProps {
    setStep: React.Dispatch<React.SetStateAction<number>>;
}

interface Director2InfoData {
    director2FullName: string;
    enterYourBvn: string;
    residentialAddress: string;
    correspondenceAddress: string;
}

export const Director2InfoForm: React.FC<Director2InfoFormProps> = ({ setStep }) => {
    const [form, setForm] = useState<Director2InfoData>({
        director2FullName: '',
        enterYourBvn: '',
        residentialAddress: '',
        correspondenceAddress: ''
    });

    const [errors, setErrors] = useState<Partial<Record<keyof Director2InfoData, string>>>({});

    const update = (key: keyof Director2InfoData, value: string) => {
        setForm((prev) => ({ ...prev, [key]: value }));
        if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

    const validate = () => {
        const e: Partial<Record<keyof Director2InfoData, string>> = {};
        if (!form.director2FullName.trim()) e.director2FullName = 'Required';
        if (!form.enterYourBvn.trim()) e.enterYourBvn = 'Required';
        else if (!/^\d{11}$/.test(form.enterYourBvn)) e.enterYourBvn = 'BVN must be 11 digits';
        if (!form.residentialAddress.trim()) e.residentialAddress = 'Required';
        if (!form.correspondenceAddress.trim()) e.correspondenceAddress = 'Required';
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const mutation = useMutation(
        async (data: Director2InfoData) => {
            const payload = {
                director2: {
                    fullName: data.director2FullName,
                    bvn: data.enterYourBvn,
                    residentialAddress: data.residentialAddress,
                    correspondenceAddress: data.correspondenceAddress
                }
            };
            return await createOrUpdateAgentOnboarding(payload);
        },
        {
            onSuccess: () => {
                toast.success('Director 2 information saved successfully');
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
                label="Full Name"
                placeholder="Olu Martins"
                value={form.director2FullName}
                onChange={(e) => update('director2FullName', e.target.value)}
            />
            {errors.director2FullName && <p className="text-sm text-red-500 -mt-2">{errors.director2FullName}</p>}

            <div>
                <Input
                    label="Enter your 11 digits (BVN)"
                    placeholder="22345678012"
                    value={form.enterYourBvn}
                    onChange={(e) => update('enterYourBvn', e.target.value)}
                />
                {errors.enterYourBvn && <p className="text-sm text-red-500 mt-1">{errors.enterYourBvn}</p>}
                {!errors.enterYourBvn && !form.enterYourBvn && (
                    <p className="text-sm text-gray-500 mt-1">BVN must be 11 digits</p>
                )}
            </div>

            <Input
                label="Residential Address"
                placeholder="13, Yeye Olowu Str, Lekki phase 1"
                value={form.residentialAddress}
                onChange={(e) => update('residentialAddress', e.target.value)}
            />
            {errors.residentialAddress && <p className="text-sm text-red-500 -mt-2">{errors.residentialAddress}</p>}

            <Input
                label="Correspondence Address"
                placeholder="13, Yeye Olowu Str, Lekki phase 1"
                value={form.correspondenceAddress}
                onChange={(e) => update('correspondenceAddress', e.target.value)}
            />
            {errors.correspondenceAddress && <p className="text-sm text-red-500 -mt-2">{errors.correspondenceAddress}</p>}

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




