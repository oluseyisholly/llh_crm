'use client';

import { Logo } from '@llh/components/logo';
import React from 'react';
import SignInForm from '../form/sign-in-form';
import { useAuth } from '@llh/hooks/auth';
import { Dict } from '@packages/types';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import Image from 'next/image';
import { setPermissionDetails } from '@llh/redux/slices/permission';
import { useAppDispatch } from '@llh/redux/store';
import { setLastLoggedInTime } from '@llh/redux/slices/auth';
import { getLastLoggedInTime } from '@llh/utils';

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
                
                localStorage.setItem('llh-tk', data?.meta?.token);
                dispatch(setPermissionDetails(data?.data?.roleData?.permission));
                dispatch(setLastLoggedInTime(getLastLoggedInTime(data?.meta?.lastLoggedIn)));
                const roleName = (data?.data?.roleData?.name || '').toLowerCase();
                const isAgent = roleName.includes('agent');
                // Persist minimal auth data for role-based UI
                try {
                    const authPayload: any = {
                        id: data?.data?.id,
                        firstName: data?.data?.firstName,
                        lastName: data?.data?.lastName,
                        email: data?.data?.email,
                        agentCode: data?.data?.agentCode,
                        type: isAgent ? 'agent' : 'admin',
                        roleData: data?.data?.roleData,
                    };
                    // Store alongside token consumers; app may also rehydrate via jwt on refresh
                    localStorage.setItem('llh-auth', JSON.stringify(authPayload));
                    // Set cookies for middleware redirects
                    document.cookie = `llh-role=${isAgent ? 'agent' : 'admin'}; path=/`;
                    document.cookie = `llh-id=${data?.data?.id}; path=/`;
                } catch {}
                
                const isDefaultPassword = (data?.meta && (data as any)?.meta?.isDefaultPassword) || (data?.data as any)?.meta?.isDefaultPassword;
                
                if (isDefaultPassword) {
                    try { localStorage.setItem('llh-default-pw', '1'); } catch {}
                    toast.warning('Please change your default password before continuing.');
                    router.push('/auth/change-password');
                } else {
                    try { localStorage.removeItem('llh-default-pw'); } catch {}
                    const agentId = data?.data?.id;
                    router.push(isAgent && agentId ? `/agent/${agentId}` : '/home');
                }
            } else {
                toast.error('Email/Password is incorrect');
            }
        });
    };

    return (
        <section className="flex flex-col items-center justify-center min-h-screen py-5 px-4">
            <Logo link="/auth/login" height={190} width={190} className="" />

            <div className="flex flex-col items-center justify-between w-full max-w-xl px-4 py-10">
                <div className="flex flex-col flex-1 justify-center gap-6 w-full items-center h-full">
                    <h1 className="text-3xl md:text-4xl font-black">Login</h1>
                    <p className="text-center text-sm md:text-base text-[#5B5B5B] max-w-md mx-auto">
                        Login to manage transactions and more.
                    </p>
                    <SignInForm handleSignInSubmit={handleSignInSubmit} isLoading={signInLoading} />
                    
                    <div className="text-center mt-2">
                        <a
                            href="/auth/forgot-password"
                            className="text-[#008080] font-semibold hover:underline text-sm"
                        >
                            Forgot Password?
                        </a>
                    </div>
                    
                    <div className="text-center mt-4">
                        <span className="text-gray-600">Sign up as an Agent </span>
                        <a
                            href="/auth/signup"
                            className="text-[#008080] font-semibold hover:underline"
                        >
                            Sign up
                        </a>
                    </div>
                </div>
            </div>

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
        </section>
    );
};

export default LoginComponent;
