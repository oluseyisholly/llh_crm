'use client';

import React from 'react';
import Image from 'next/image';
import { VerifyPage } from '@llh/components/ui/signup';
import { Logo } from '@llh/components/logo';

export default function Page() {
    return (
        <div className="min-h-screen relative">
            <div className="absolute top-6 left-6 flex items-center gap-2 z-10">
                <div>
                    <Logo link="/auth/login" height={190} width={190} className="" />
                </div>
            </div>
            
            <div className="flex min-h-screen flex-col md:flex-row">
                <div className="w-full md:w-1/2 bg-white flex flex-col p-4 sm:p-6 pt-20 sm:pt-24">
                    <div className="mx-auto w-full max-w-[360px]">
                        <VerifyPage />
                    </div>
                    <div className='mt-auto flex justify-center pt-6 sm:pt-10'>
                        <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6">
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
                
                <div className="hidden md:block md:w-1/2 fixed right-0 top-0 h-screen bg-cover bg-center" 
                     style={{ backgroundImage: 'url("/images/C5.jpg")' }}>
                    <div className="m-12 rounded-md absolute bottom-0 left-0 right-0 p-8 text-white bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10">
                        <h2 className="text-4xl font-bold mb-4">Ikoyi Lagoons</h2>
                        <p className="text-lg opacity-90">
                        The most valuable land is the land created before the world even realises it exists
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

