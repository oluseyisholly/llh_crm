'use client';

import { Logo } from '@llh/components/logo';
import React, { useState } from 'react';
import { useAuth } from '@llh/hooks/auth';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, Input } from '@packages/ui';
import { Button } from '@packages/ui';
import { IconLoader2 } from '@tabler/icons-react';

const forgotPasswordSchema = z.object({
    email: z.string().email('Please enter a valid email address').min(1, 'Email is required'),
});

const ForgotPasswordComponent = () => {
    const router = useRouter();
    const { forgotPassword, forgotPasswordResponse } = useAuth();
    const { isLoading } = forgotPasswordResponse;

    const form = useForm<z.infer<typeof forgotPasswordSchema>>({
        resolver: zodResolver(forgotPasswordSchema),
        defaultValues: {
            email: '',
        },
    });

    const handleSubmit = async (values: z.infer<typeof forgotPasswordSchema>) => {
        try {
            const result: any = await forgotPassword({
                payload: { email: values.email },
            }).unwrap();

            if (result?.status) {
                toast.success('OTP sent successfully. Please check your email.');
                // Store email in localStorage for reset password page
                localStorage.setItem('reset-password-email', values.email);
                router.push('/auth/reset-password');
            } else {
                toast.error(result?.message || 'Failed to send OTP. Please try again.');
            }
        } catch (error: any) {
            const errorMessage = error?.data?.message || error?.message || 'Failed to send OTP. Please try again.';
            toast.error(errorMessage);
        }
    };

    return (
        <section className="flex flex-col items-center justify-center min-h-screen py-5 px-4">
            <Logo link="/auth/login" height={190} width={190} className="" />

            <div className="flex flex-col items-center justify-between w-full max-w-xl px-4 py-10">
                <div className="flex flex-col flex-1 justify-center gap-6 w-full items-center h-full">
                    <h1 className="text-3xl md:text-4xl font-black">Forgot Password</h1>
                    <p className="text-center text-sm md:text-base text-[#5B5B5B] max-w-md mx-auto">
                        Enter your email address and we'll send you an OTP to reset your password.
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
                                        Sending...
                                    </>
                                ) : (
                                    'Send OTP'
                                )}
                            </Button>
                        </form>
                    </Form>

                    <div className="text-center mt-4">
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

export default ForgotPasswordComponent;

