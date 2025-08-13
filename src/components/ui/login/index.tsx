'use client';

import { Logo } from '@llh/components/logo';
import React from 'react';
import SignInForm from '../form/sign-in-form';
import { useAuth } from '@llh/hooks/auth';
import { Dict } from '@packages/types';
import { AppAlert } from '@llh/components/_shared';
import { IconAlertCircle } from '@tabler/icons-react';

const LoginComponent = () => {
    const { signIn, authData, signInResponse } = useAuth();
    const { isSuccess: isLoginSuccess, isLoading: signInLoading, error: signInError, data } = signInResponse;
    const handleSignInSubmit = (payload: Dict) => {
        console.log('payload:::', payload);
        signIn({
            payload,
            options: { noSuccessMessage: true }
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
                        <ErrorAlert message={'Login Error'} />
                        {/* {signInError && errorMessage && <ErrorAlert message={errorMessage} />} */}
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
