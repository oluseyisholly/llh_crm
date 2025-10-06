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
            
            <div className="flex min-h-screen">
                <div className="w-1/2 bg-white flex flex-col p-6 pt-24">
                    <div className="mx-auto w-[360px] max-w-md">
                        <VerifyPage />
                    </div>
                    <div className='mt-auto flex justify-center pt-10'>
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
                
                <div className="w-1/2 fixed right-0 top-0 h-screen bg-cover bg-center" 
                     style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")' }}>
                    <div className="m-12 rounded-md absolute bottom-0 left-0 right-0 p-8 text-white bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10">
                        <h2 className="text-4xl font-bold mb-4">Waterfront Living</h2>
                        <p className="text-lg opacity-90">
                            The masterplan incorporates serene lakes and lush greenery along the waterfront, 
                            providing residents with a picturesque environment for peaceful living.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

