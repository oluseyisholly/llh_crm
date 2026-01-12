'use client';

import React, { useEffect, useState } from 'react';
import { VerificationCodeInput } from './VerificationCodeInput';
import { Button } from '@packages/ui';
import { verifyAgent, resendAgentVerification } from '@llh/queries/agent';
import { useMutation } from 'react-query';
import { toast } from 'sonner';
import { IconLoader2 } from '@tabler/icons-react';
import { useAppDispatch } from '@llh/redux/store';
import { setAuthData } from '@llh/redux/slices/auth';

const VerificationCodeForm = () => {
    const [code, setCode] = useState('');
    const [error, setError] = useState<string>();
    const [email, setEmail] = useState("");
    const dispatch = useAppDispatch();

    useEffect(() => {
        const storedEmail = localStorage.getItem('llh-agent-email') || '';
        setEmail(storedEmail);
    }, [])

    const mutation = useMutation(verifyAgent, {
        onSuccess: (data) => {
            console.log('Verify success, data:', data);
            
            // Set auth data in Redux just like admin login does
            if (data) {
                dispatch(setAuthData({
                    id: data.id,
                    firstName: data.firstName,
                    lastName: data.lastName,
                    email: data.email,
                    agentCode: data.agentCode,
                    roleData: data.roleData,
                    type: data.type || 'agent',
                }));
            }
            
            toast.success('Account verified successfully');
            // Wait a bit for token to be saved before redirecting
            setTimeout(() => {
                window.location.href = '/auth/onboarding';
            }, 500);
        },
        onError: (error: Error) => {
            console.log('Verify error:', error);
            toast.error(error.message);
        }
    });

    const resendMutation = useMutation(resendAgentVerification, {
        onSuccess: () => {
            toast.success('Verification code resent successfully');
        },
        onError: (error: Error) => {
            toast.error(error.message);
        }
    });

    const handleSubmit = () => {
        if (code.length !== 4) {
            setError('Please enter the complete 4-digit code');
            return;
        }
        setError(undefined);
        mutation.mutate({ otp: code, email: localStorage.getItem('llh-agent-email') || '' });
    };

    const handleCodeChange = (value: string) => {
        setCode(value);
        if (error) {
            setError(undefined);
        }
    };

    return (
        <div className="space-y-4 sm:space-y-6">
            <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">Enter Verification Code</h1>
                <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base">
                    Please enter the four (4) digit verification code sent to this email address{" "}
                    <span className="font-medium break-all">{email}</span> below to complete your
                    account creation.
                </p>
            </div>

            <form
                className="space-y-6"
                onSubmit={(e) => {
                    e.preventDefault();
                    handleSubmit();
                }}
            >
                <VerificationCodeInput
                    value={code}
                    onChange={handleCodeChange}
                    error={error}
                    disabled={mutation.isLoading}
                />

                <Button
                    type="submit"
                    disabled={mutation.isLoading || code.length !== 4}
                    className="w-full bg-[#008080] hover:bg-[#006666]"
                >
                    {mutation.isLoading ? (
                        <>
                            <IconLoader2 className="mr-2 h-4 w-4 animate-spin" />
                            Verifying...
                        </>
                    ) : (
                        'Verify Email'
                    )}
                </Button>
            </form>

            <div className="text-center">
                <button
                    type="button"
                    onClick={() => resendMutation.mutate({ email: localStorage.getItem('llh-agent-email') || '' })}
                    disabled={resendMutation.isLoading}
                    className="text-[#008080] font-bold hover:underline disabled:opacity-50 cursor-pointer"
                >
                    {resendMutation.isLoading ? 'Sending...' : 'Get New Code'}
                </button>
            </div>
        </div>
    );
};

export { VerificationCodeForm };

