'use client';
import React from 'react';
import { usePathname } from 'next/navigation';
import { Progress } from './Progress';
import Image from 'next/image';

interface OnboardingCardProps {
    title?: string;
    subtitle?: string;
    step: number;
    totalSteps: number;
    children: React.ReactNode;
}

export const OnboardingCard: React.FC<OnboardingCardProps> = ({
    title = 'Complete Onboarding',
    subtitle = 'Personal information',
    step,
    totalSteps,
    children
}) => {
    const pathname = usePathname();
    const isInSettings = pathname?.includes('/settings');
    return (
        <div className={isInSettings ? "max-w-[360px]" : "max-w-[360px] mx-auto"}>
            {!isInSettings && (
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-gray-900 mb-3">{title}</h1>
                </div>
            )}

            <div className={isInSettings ? "mb-1" : "mb-3"}>
                <Progress current={step} total={totalSteps} />
            </div>

            {!isInSettings && (
                <div className="mb-4">
                    <p className="text-lg font-semibold text-gray-900">{subtitle}</p>
                </div>
            )}

            {children}

            {!isInSettings && (
                <div className="text-center mt-6">
                    <div className="flex flex-wrap justify-center items-center gap-6">
                        <Image
                            src="/images/prism-logo.svg"
                            width={100}
                            height={100}
                            alt="prisma-logo"
                            className="w-16 sm:w-20 md:w-24 h-auto"
                        />
                        <Image
                            src="/images/powered-by.svg"
                            width={50}
                            height={50}
                            alt="powered-by"
                            className="w-10 sm:w-12 md:w-14 h-auto"
                        />
                        <Image
                            src="/images/realEstate.svg"
                            width={40}
                            height={40}
                            alt="real-estate"
                            className="w-8 sm:w-10 md:w-12 h-auto"
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

