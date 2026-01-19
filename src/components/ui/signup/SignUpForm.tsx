'use client';
import React, { useState } from 'react';
import { Input } from '@packages/ui';
import { Button } from '@packages/ui';
import { Checkbox } from '@packages/ui';
import { PasswordInput } from '@llh/components/_shared/PasswordInput';
import { useMutation } from 'react-query';
import { createAgent } from '@llh/queries/agent';
import { toast } from 'sonner';
import { IconLoader2 } from '@tabler/icons-react';
import { validatePassword } from '@llh/utils/passwordValidation';
import { LLHSelect } from '@packages/ui/select-new';
import { useCountryStateSelectors } from '@llh/components/_shared/containers/country-select/country';
import Link from 'next/link';

interface SignUpFormProps {
    onLoginPress: () => void;
}

interface SignUpData {
    firstName: string;
    lastName: string;
    companyName: string;
    lasreraCertificateNumber?: string;
    email: string;
    phoneNumber: string;
    countryCode: string;
    address: string;
    tin: string;
    password: string;
    agreeToTerms: boolean;
    agreeToPolicy: boolean;
}

const SignUpForm: React.FC<SignUpFormProps> = ({ onLoginPress }) => {
    const [formData, setFormData] = useState<SignUpData>({
        firstName: '',
        lastName: '',
        companyName: '',
        lasreraCertificateNumber: '',
        email: '',
        phoneNumber: '',
        countryCode: '+234',
        address: '',
        tin: '',
        password: '',
        agreeToTerms: false,
        agreeToPolicy: false,
    });
    const [passwordError, setPasswordError] = useState<string>('');
    const [fieldErrors, setFieldErrors] = useState<{
        tin?: string;
        lasreraCertificateNumber?: string;
    }>({});
    
    const { phoneCodes } = useCountryStateSelectors({
        defaultCountry: '',
        defaultState: ''
    });

    const updateFormData = (field: keyof SignUpData, value: any) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        if (fieldErrors[field as keyof typeof fieldErrors]) {
            setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
        }
        
        // Validate password on change
        if (field === 'password') {
            const validation = validatePassword(value);
            setPasswordError(validation.isValid ? '' : validation.message);
        }
    };

    const mutation = useMutation(createAgent, {
        onSuccess: () => {
            // Mark user as new for tour display
            localStorage.setItem('isNewUser', 'true');
            localStorage.setItem('llh-agent-email', formData.email);
            window.location.href = '/auth/verify';
        },
        onError: (error: Error) => {
            toast.error(error.message);
        }
    });

    const validateTinAndLasrera = () => {
        const errors: { tin?: string; lasreraCertificateNumber?: string } = {};

        if (formData.lasreraCertificateNumber) {
            const lasreraRegex = /^\d{6}$/;
            if (!lasreraRegex.test(formData.lasreraCertificateNumber.trim())) {
                errors.lasreraCertificateNumber = 'LASRERA Practitioner\'s ID must be 6 digits';
            }
        }

        if (formData.tin) {
            // Format like 31349513-0001 (8 digits-hyphen-4 digits)
            const tinRegex = /^\d{8}-\d{4}$/;
            if (!tinRegex.test(formData.tin.trim())) {
                errors.tin = 'TIN must be in the format 31349513-0001 (8 digits-hyphen-4 digits)';
            }
        }

        setFieldErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Clear any existing tokens before signup
        try {
            localStorage.removeItem('llh-tk');
            localStorage.removeItem('llh-agent-email');
        } catch (_) {}
        
        // Validate password before submission
        const passwordValidation = validatePassword(formData.password);
        if (!passwordValidation.isValid) {
            setPasswordError(passwordValidation.message);
            toast.error(passwordValidation.message);
            return;
        }

        // Validate LASRERA and TIN formats
        if (!validateTinAndLasrera()) {
            toast.error('Please fix the highlighted LASRERA/TIN fields');
            return;
        }
        
        // Map the form data to match the createAgent payload
        const payload = {
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            phoneNumber: formData.phoneNumber,
            password: formData.password,
            countryCode: formData.countryCode,
            companyName: formData.companyName,
            address: formData.address,
            tin: formData.tin,
            lasreraCertificateNumber: formData.lasreraCertificateNumber
        };
        
        mutation.mutate(payload as any);
    };

    const isFormValid = () => {
        const passwordValidation = validatePassword(formData.password);
        return (
            formData.firstName.trim() &&
            formData.lastName.trim() &&
            formData.companyName.trim() &&
            formData.email.trim() &&
            formData.phoneNumber.trim() &&
            formData.address.trim() &&
            formData.tin.trim() &&
            formData.password &&
            passwordValidation.isValid &&
            !passwordError &&
            !fieldErrors.tin &&
            !fieldErrors.lasreraCertificateNumber &&
            formData.agreeToTerms &&
            formData.agreeToPolicy
        );
    };

    return (
        <div className="w-full space-y-6">
            <div className="text-left">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Sign up as an Agent</h1>
                <p className="text-sm text-gray-600">Create a new account</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                    label="First Name"
                    placeholder="John"
                    value={formData.firstName}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                        updateFormData('firstName', e.target.value)
                    }
                />

                <Input
                    label="Last Name"
                    placeholder="Doe"
                    value={formData.lastName}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                        updateFormData('lastName', e.target.value)
                    }
                />

                <Input
                    label="Company Name"
                    placeholder="Mati Real Estate"
                    value={formData.companyName}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                        updateFormData('companyName', e.target.value)
                    }
                />

                <Input
                    label="LASRERA Practitioner&apos;s ID"
                    placeholder="e.g. 128993"
                    value={formData.lasreraCertificateNumber || ''}
                    inputMode="numeric"
                    maxLength={6}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        // Only allow digits, max 6 characters
                        const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 6);
                        updateFormData('lasreraCertificateNumber', digitsOnly);
                    }}
                />
                {fieldErrors.lasreraCertificateNumber && (
                    <p className="text-sm text-red-500 -mt-2">
                        {fieldErrors.lasreraCertificateNumber}
                    </p>
                )}
                {!fieldErrors.lasreraCertificateNumber && formData.lasreraCertificateNumber && (
                    <p className="text-sm text-gray-500 -mt-2">Must be exactly 6 digits (e.g., 128993)</p>
                )}

                <Input
                    label="Email Address"
                    type="email"
                    placeholder="skinnnnnni@gmail.com"
                    value={formData.email}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                        updateFormData('email', e.target.value)
                    }
                />

                <div className="flex gap-2 w-full">
                    <div className="w-[30%]">
                        <LLHSelect
                            label="Code"
                            value={formData.countryCode}
                            onChange={(e) => updateFormData('countryCode', e.target.value)}
                            name="countryCode"
                            options={Array.from(
                                new Map(
                                    phoneCodes.map((code: string) => {
                                        const formatted = code.startsWith('+') ? code : `+${code}`;
                                        return [formatted, { label: formatted, value: formatted }];
                                    })
                                ).values()
                            ) as any}
                        />
                    </div>
                    <div className="w-[70%]">
                        <Input
                            label="Phone Number"
                            type="tel"
                            placeholder="8080808007"
                            value={formData.phoneNumber}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                                updateFormData('phoneNumber', e.target.value)
                            }
                        />
                    </div>
                </div>

                <Input
                    label="Address"
                    placeholder="13, Tiyee Obase Str, Lekki phase 1"
                    value={formData.address}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                        updateFormData('address', e.target.value)
                    }
                />

                <div>
                    <Input
                        label="Tax Identification Number"
                        placeholder="31349513-0001"
                        value={formData.tin}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                            updateFormData('tin', e.target.value)
                        }
                    />
                    {fieldErrors.tin && (
                        <p className="text-sm text-red-500 mt-1">
                            {fieldErrors.tin}
                        </p>
                    )}
                    {!fieldErrors.tin && formData.tin && (
                        <p className="text-sm text-gray-500 mt-1">Format: digits-hyphen-digits (e.g., 31349513-0001)</p>
                    )}
                </div>

                <div>
                    <PasswordInput
                        label="Password"
                        placeholder="****************"
                        value={formData.password}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                            updateFormData('password', e.target.value)
                        }
                    />
                    {passwordError && <p className="text-sm text-red-500 mt-1">{passwordError}</p>}
                    {!passwordError && formData.password && (
                        <p className="text-sm text-gray-500 mt-1">
                            Password must contain: 8+ characters, uppercase, lowercase, number, and special character
                        </p>
                    )}
                    {!formData.password && (
                        <p className="text-sm text-gray-500 mt-1">
                            Password must contain: 8+ characters, uppercase, lowercase, number, and special character
                        </p>
                    )}
                </div>

                <div className="flex items-start space-x-2">
                    <Checkbox
                        checked={formData.agreeToTerms}
                        onCheckedChange={(checked) => updateFormData('agreeToTerms', checked)}
                    />
                    <label className="text-sm text-gray-600 leading-relaxed">
                        I agree to the <Link href="/legal/terms" target="_blank" className="text-[#008080] font-semibold hover:underline">Terms & Conditions</Link> of the LLHRE Prism platform
                    </label>
                </div>
                <div className="flex items-start space-x-2">
                    <Checkbox
                        checked={formData.agreeToPolicy}
                        onCheckedChange={(checked) => updateFormData('agreeToPolicy', checked)}
                    />
                    <label className="text-sm text-gray-600 leading-relaxed">
                        I agree to the <Link href="/legal/privacy" target="_blank" className="text-[#008080] font-semibold hover:underline">Privacy Policy</Link> of the LLHRE Prism platform
                    </label>
                </div>

                <Button
                    type="submit"
                    disabled={mutation.isLoading || !isFormValid()}
                    className="w-full bg-[#008080] hover:bg-[#006666]"
                >
                    {mutation.isLoading ? (
                        <>
                            <IconLoader2 className="mr-2 h-4 w-4 animate-spin" />
                            Creating Account...
                        </>
                    ) : (
                        'Create Account'
                    )}
                </Button>
            </form>

            <div className="text-center text-sm">
                <span className="text-gray-600">Already have an account? </span>
                <button
                    type="button"
                    onClick={onLoginPress}
                    className="text-[#008080] font-semibold hover:underline"
                >
                    Log in
                </button>
            </div>
        </div>
    );
};

export { SignUpForm };
