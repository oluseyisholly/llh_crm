/* eslint-disable @next/next/no-img-element */
'use client';

import { Logo } from '@llh/components/logo';
import React from 'react';
import SignInForm from '../form/sign-in-form';
import { useAuth } from '@llh/hooks/auth';
import { Dict } from '@packages/types';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useAppDispatch } from '@llh/redux/store';
import { setPermissionDetails } from '@llh/redux/slices/permission';

const LoginComponent = () => {
    const router = useRouter();
    const dispatch = useAppDispatch();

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
                // This should be remove later and ensure all query relies on http cookies
                localStorage.setItem('llh-tk', data?.meta?.token);

                dispatch(setPermissionDetails(data?.data?.roleData?.permission));

                router.push('/investor');
            } else {
                toast.error('Email/Password is incorrect');
            }
        });
    };

    return (
        <section className="flex items-center flex-col justify-center h-screen m">
            <Logo height={120} width={100} />

            <div className="flex flex-col items-center justify-between h-full max-w-xl px-4 py-10">
                <div className="flex md:w-[500px] mx-auto flex-col flex-1 justify-center gap-6 w-full items-center h-full">
                    <h1 className="text-4xl font-semibold ">Login</h1>
                    <p className="text-center md:w-[400px] text-[#5B5B5B] mx-auto">
                        Login into the admin account to manage land inventory, transactions, investors, and many more.
                    </p>
                    <SignInForm handleSignInSubmit={handleSignInSubmit} isLoading={signInLoading} />
                </div>
            </div>

            <div
                className={`flex justify-center items-center bottom-0 mb-10`}
                // style={{ backgroundImage: `url('/images/footer-logo.png')` }}
            >
                <img
                    src={'/images/prism-footer.svg'}
                    // width={150}
                    // height={100}
                    alt=" Logo"
                    className="object-contain w-full"
                />
            </div>
        </section>
    );
};

export default LoginComponent;
