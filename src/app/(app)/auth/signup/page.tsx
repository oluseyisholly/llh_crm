'use client';

import React from 'react';
import { SignUpForm } from '@llh/components/ui/signup';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Logo } from '@llh/components/logo';

export default function SignUpPage() {
    const router = useRouter();

    const handleLoginPress = () => {
        router.push('/auth/login');
    };

    return (
        <div className="min-h-screen relative bg-white">
            <div className="absolute top-6 left-6 flex items-center gap-2 z-10">
                <div>
                <Logo link="/auth/login" height={190} width={190} className="" />
                </div>
            </div>
            
            <div className="min-h-screen flex flex-col items-center justify-center p-6 pt-32">
                <div className="w-[360px]">
                    <SignUpForm onLoginPress={handleLoginPress} />
                </div>
                
                <div className='mt-auto pt-10 pb-6'>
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
            </div>
        </div>
    );
}

