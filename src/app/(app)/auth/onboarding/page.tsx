'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { OnboardingCard, DirectorInfoForm, BankDetailsForm, DirectorDocumentForm } from '@llh/components/ui/onboarding';
import { Logo } from '@llh/components/logo';

export default function OnboardingPage() {
    const [step, setStep] = useState(1);
    const totalSteps = 3;

    return (
        <div className="min-h-screen bg-gray-50 relative">
            <div className="absolute top-6 left-6 z-10">
                <Logo link="/auth/login" height={190} width={190} className="" />
            </div>

            <div className="py-10 pt-24">
                <OnboardingCard title="Onboarding" subtitle={''} step={step} totalSteps={totalSteps}>
                    {step === 1 && <DirectorInfoForm setStep={setStep} />}
                    {step === 2 && <BankDetailsForm setStep={setStep} />}
                    {step === 3 && <DirectorDocumentForm setStep={setStep} />}
                </OnboardingCard>
            </div>
        </div>
    );
}

