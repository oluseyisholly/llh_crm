'use client';

import { Logo } from '@llh/components/logo';
import React, { useState, useEffect } from 'react';
import { useAuth } from '@llh/hooks/auth';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, Input } from '@packages/ui';
import { PasswordInput } from '@llh/components/_shared';
import { validatePassword } from '@llh/utils/passwordValidation';
import { Button } from '@packages/ui';
import { IconLoader2 } from '@tabler/icons-react';

const resetPasswordSchema = z
    .object({
        email: z.string().email('Please enter a valid email address').min(1, 'Email is required'),
        otp: z.string().min(4, 'OTP must be at least 4 characters').min(1, 'OTP is required'),
        // Let frontend `validatePassword` handle strength & length; schema just checks presence
        password: z.string().min(1, 'Password is required'),
        confirmPassword: z.string().min(1, 'Please confirm your password'),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords don't match",
        path: ['confirmPassword'],
    });

const ResetPasswordComponent = () => {
    const router = useRouter();
    const { updatePassword, updatePasswordResponse } = useAuth();
    const { isLoading } = updatePasswordResponse;
    const [email, setEmail] = useState('');
    const [passwordError, setPasswordError] = useState<string>('');

    useEffect(() => {
        // Get email from localStorage
        const storedEmail = localStorage.getItem('reset-password-email');
        if (storedEmail) {
            setEmail(storedEmail);
        } else {
            // If no email found, redirect to forgot password
            toast.error('Please request a password reset first.');
            router.push('/auth/forgot-password');
        }
    }, [router]);

    const form = useForm<z.infer<typeof resetPasswordSchema>>({
        resolver: zodResolver(resetPasswordSchema),
        defaultValues: {
            email: email,
            otp: '',
            password: '',
            confirmPassword: '',
        },
    });

    // Update email field when it's loaded from localStorage
    useEffect(() => {
        if (email) {
            form.setValue('email', email);
        }
    }, [email, form]);

    const handleSubmit = async (values: z.infer<typeof resetPasswordSchema>) => {
        // Frontend password strength validation (same as signup)
        const passwordValidation = validatePassword(values.password);
        if (!passwordValidation.isValid) {
            setPasswordError(passwordValidation.message);
            toast.error(passwordValidation.message);
            return;
        }

        try {
            // Backend expects 'otp' not 'resetPasswordCode'
            const result: any = await updatePassword({
                payload: {
                    email: values.email,
                    otp: values.otp,
                    password: values.password,
                },
            }).unwrap();

            if (result?.status) {
                toast.success('Password reset successfully! Please login with your new password.');
                localStorage.removeItem('reset-password-email');
                router.push('/auth/login');
            } else {
                toast.error(result?.message || 'Failed to reset password. Please try again.');
            }
        } catch (error: any) {
            const errorMessage = error?.data?.message || error?.message || 'Failed to reset password. Please try again.';
            toast.error(errorMessage);
        }
    };

    return (
        <section className="flex flex-col items-center justify-center min-h-screen py-5 px-4">
            <Logo link="/auth/login" height={190} width={190} className="" />

            <div className="flex flex-col items-center justify-between w-full max-w-xl px-4 py-10">
                <div className="flex flex-col flex-1 justify-center gap-6 w-full items-center h-full">
                    <h1 className="text-3xl md:text-4xl font-black">Reset Password</h1>
                    <p className="text-center text-sm md:text-base text-[#5B5B5B] max-w-md mx-auto">
                        Enter the OTP sent to your email and create a new password.
                    </p>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(handleSubmit)} className="w-full">
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem className="w-full h-17 mt-1 mb-5">
                                        <FormControl>
                                            <Input
                                                placeholder="Email address"
                                                label="Email address"
                                                className="h-17"
                                                type="email"
                                                disabled
                                                {...field}
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="otp"
                                render={({ field }) => (
                                    <FormItem className="w-full h-17 mt-1 mb-5">
                                        <FormControl>
                                            <Input
                                                placeholder="Enter OTP"
                                                label="OTP"
                                                className="h-17"
                                                {...field}
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="password"
                                render={({ field }) => (
                                    <FormItem className="w-full h-17 mt-1 mb-5">
                                        <FormControl>
                                            <PasswordInput
                                                className="h-17"
                                                placeholder="New Password"
                                                label="New Password"
                                                {...field}
                                                onChange={(e) => {
                                                    field.onChange(e);
                                                    const value = e.target.value;
                                                    const validation = validatePassword(value);
                                                    setPasswordError(validation.isValid ? '' : validation.message);
                                                }}
                                            />
                                        </FormControl>
                                        {passwordError ? (
                                            <p className="text-sm text-red-500 mt-2 mb-1">{passwordError}</p>
                                        ) : (
                                            <p className="text-sm text-gray-500 mt-2 mb-1">
                                                Password must contain: 8+ characters, uppercase, lowercase, number, and special character
                                            </p>
                                        )}
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="confirmPassword"
                                render={({ field }) => (
                                    <FormItem className="w-full h-17 mt-13 mb-5">
                                        <FormControl>
                                            <PasswordInput
                                                className="h-17"
                                                placeholder="Confirm Password"
                                                label="Confirm Password"
                                                {...field}
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <Button className="bg-Green_primary w-full" disabled={isLoading} type="submit">
                                {isLoading ? (
                                    <>
                                        <IconLoader2 className="w-4 h-4 ml-2 animate-spin" />
                                        Resetting...
                                    </>
                                ) : (
                                    'Reset Password'
                                )}
                            </Button>
                        </form>
                    </Form>

                    <div className="text-center mt-4">
                        <span className="text-gray-600">Didn&apos;t receive OTP? </span>
                        <a
                            href="/auth/forgot-password"
                            className="text-[#008080] font-semibold hover:underline"
                        >
                            Resend
                        </a>
                    </div>
                    <div className="text-center mt-2">
                        <span className="text-gray-600">Remember your password? </span>
                        <a
                            href="/auth/login"
                            className="text-[#008080] font-semibold hover:underline"
                        >
                            Login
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

export default ResetPasswordComponent;

