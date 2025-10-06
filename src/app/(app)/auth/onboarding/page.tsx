'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { 
    OnboardingCard, 
    DirectorInfoForm, 
    Director1BankDetailsForm,
    Director1DocumentForm,
    Director2InfoForm, 
    Director2BankDetailsForm,
    Director2DocumentForm
} from '@llh/components/ui/onboarding';
import { Logo } from '@llh/components/logo';

export default function OnboardingPage() {
    const [step, setStep] = useState(1);
    const totalSteps = 6;

    return (
        <div className="min-h-screen bg-gray-50 relative">
            <div className="absolute top-6 left-6 z-10">
                <Logo link="/auth/login" height={190} width={190} className="" />
            </div>

            <div className="py-10 pt-24">
                <OnboardingCard title="Onboarding" subtitle={''} step={step} totalSteps={totalSteps}>
                    {step === 1 && <DirectorInfoForm setStep={setStep} />}
                    {step === 2 && <Director1BankDetailsForm setStep={setStep} />}
                    {step === 3 && <Director1DocumentForm setStep={setStep} />}
                    {step === 4 && <Director2InfoForm setStep={setStep} />}
                    {step === 5 && <Director2BankDetailsForm setStep={setStep} />}
                    {step === 6 && <Director2DocumentForm setStep={setStep} />}
                </OnboardingCard>
            </div>
        </div>
    );
}

