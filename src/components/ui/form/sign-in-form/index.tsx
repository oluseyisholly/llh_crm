'use client';

import { Dict } from '@llh/types/types';
import { HTMLAttributes } from 'react';
import { signInValidationSchema } from './validation';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form, FormControl, FormField, FormItem, Input } from '@packages/ui';
import { PasswordInput } from '@llh/components/_shared';
import { Button } from '@packages/ui';
import { IconLoader2 } from '@tabler/icons-react';

interface SignInFormProps extends HTMLAttributes<HTMLDivElement> {
    isLoading: boolean;
    handleSignInSubmit: (payload: Dict) => void;
    error?: Dict;
}

const SignInForm = (props: SignInFormProps) => {
    const { isLoading, handleSignInSubmit } = props;

    const handleFormSubmit = (values: z.infer<typeof signInValidationSchema>) => {
        handleSignInSubmit(values);
    };

    const form = useForm<z.infer<typeof signInValidationSchema>>({
        resolver: zodResolver(signInValidationSchema),
        defaultValues: {
            email: '',
            password: ''
        }
    });

    return (
        <section className="flex flex-col w-full gap-4">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(handleFormSubmit)}>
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
                                        placeholder="Password"
                                        label="Password"
                                        {...field}
                                    />
                                </FormControl>
                            </FormItem>
                        )}
                    />
                    <Button className="bg-Green_primary w-full" disabled={isLoading}>
                        {isLoading ? <IconLoader2 className="w-4 h-4 ml-2 animate-spin" /> : 'Login'}
                    </Button>
                </form>
            </Form>
        </section>
    );
};

export default SignInForm;
