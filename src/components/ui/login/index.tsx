'use client';

import { Logo } from '@llh/components/logo';
import React from 'react';
import SignInForm from '../form/sign-in-form';
import { useAuth } from '@llh/hooks/auth';
import { Dict } from '@packages/types';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';


const LoginComponent = () => {
    const router = useRouter();

    const { signIn, signInResponse } = useAuth();
    const { isLoading: signInLoading } = signInResponse;

    const handleSignInSubmit = (payload: Dict) => {
        signIn({
            payload,
            options: { noSuccessMessage: true }
        }).then(async ({ data }: any) => {
            if (data?.data) {
                await fetch('/api/admin', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ token: data?.meta?.token })
                });
                localStorage.setItem('llh-tk', data?.meta?.token); // This should be remove later and ensure all query relies on http cookies
                router.push('/investor');
            } else {
                toast.error('Email/Password is incorrect');
            }
        });
    };

    return (
        <section className="flex items-center justify-center h-screen m">
            <div className="flex flex-col items-center justify-between h-full max-w-xl px-4 py-10">
                <Logo height={120} width={100} />
                <div className="flex md:w-[500px] mx-auto flex-col flex-1 justify-center gap-6 w-full items-center h-full">
                    <h1 className="text-4xl font-semibold ">Login</h1>
                    <p className="text-center md:w-[400px] text-[#5B5B5B] mx-auto">
                        Login into the admin account to manage land inventory, transactions, investors, and many more.
                    </p>
                    <SignInForm handleSignInSubmit={handleSignInSubmit} isLoading={signInLoading} />
                </div>
            </div>
        </section>
    );
};

export default LoginComponent;
