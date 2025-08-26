'use client';

import { Logo } from '@llh/components/logo';
import React, { useState } from 'react';
import SignInForm from '../form/sign-in-form';
import { useAuth } from '@llh/hooks/auth';
import { Dict } from '@packages/types';
import { AppAlert } from '@llh/components/_shared';
import { IconAlertCircle } from '@tabler/icons-react';
import { get } from 'lodash';
import { useRouter } from 'next/navigation';


const LoginComponent = () => {
    const router = useRouter();
    const [error, setError] = useState('');

    const { signIn, signInResponse } = useAuth();
    const { isLoading: signInLoading, error: signInError } = signInResponse;

    const errorMessage = get(signInError, ['data', 'meta', 'error', 'message'], 'An error occurred, please try again.');

    const handleSignInSubmit = (payload: Dict) => {
        signIn({
            payload,
            options: { noSuccessMessage: true }
        }).then(({ data }: any) => {
            if (data?.data) {
                router.push('/investor');
            } else {
                setError('Email/Password is incorrect');
            }
        });
    };

    const ErrorAlert = ({ message }: { message: string }) => (
        <AppAlert
            variant="destructive"
            className="items-center mx-auto mb-3"
            description={message}
            icon={<IconAlertCircle />}
        />
    );

    return (
        <section className="flex items-center justify-center h-screen m">
            <div className="flex flex-col items-center justify-between h-full max-w-xl px-4 py-10">
                <Logo height={120} width={100} />
                <div className="flex md:w-[500px] mx-auto flex-col flex-1 justify-center gap-6 w-full items-center h-full">
                    <h1 className="text-4xl font-semibold ">Login</h1>
                    <p className="text-center md:w-[400px] text-[#5B5B5B] mx-auto">
                        Login into the admin account to manage land inventory, transactions, investors, and many more.
                    </p>
                    <div className="mt-2">
                        {error || (signInError && errorMessage && <ErrorAlert message={error || errorMessage} />)}
                    </div>
                    <SignInForm
                        handleSignInSubmit={handleSignInSubmit}
                        isLoading={signInLoading}
                        // error={signInError}
                    />
                </div>
            </div>
        </section>
    );
};

export default LoginComponent;
