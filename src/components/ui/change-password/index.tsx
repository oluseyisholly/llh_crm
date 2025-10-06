'use client';

import { Logo } from '@llh/components/logo';
import React, { useState } from 'react';
import { toast } from 'sonner';
import { PasswordInput } from '@llh/components/_shared';
import { Button } from '@packages/ui';
import { IconLoader2 } from '@tabler/icons-react';
import { useChangePasswordMutation } from '@llh/services/auth';
import { validatePassword } from '@llh/utils/passwordValidation';

const ChangePasswordComponent = () => {
    const [form, setForm] = useState({ currentPassword: '', newPassword: '' });
    const [passwordError, setPasswordError] = useState<string>('');
    const [changePassword, changePasswordResponse] = useChangePasswordMutation();

    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
        
        // Validate new password on change
        if (e.target.name === 'newPassword') {
            const validation = validatePassword(e.target.value);
            setPasswordError(validation.isValid ? '' : validation.message);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.currentPassword || !form.newPassword) return;
        
        const validation = validatePassword(form.newPassword);
        if (!validation.isValid) {
            toast.error(validation.message);
            return;
        }
        try {
            const res: any = await changePassword({ payload: { currentPassword: form.currentPassword, newPassword: form.newPassword } }).unwrap();
            toast.success(res?.message || 'Password changed successfully. Please login again.');
            try { localStorage.removeItem('llh-default-pw'); localStorage.removeItem('llh-tk'); } catch {}
            setTimeout(() => { window.location.href = '/auth/login'; }, 800);
        } catch (error: any) {
            toast.error(error?.data?.message || error?.message || 'Failed to change password');
        }
    };

    const validation = validatePassword(form.newPassword);
    const disabled = changePasswordResponse?.isLoading || !form.currentPassword || !validation.isValid || !!passwordError;

    return (
        <section className="flex flex-col items-center justify-center min-h-screen py-5 px-4">
            <Logo link="/auth/login" height={190} width={190} className="" />
            <div className="flex flex-col items-center justify-between w-full max-w-xl px-4 py-10">
                <div className="flex flex-col flex-1 justify-center gap-6 w-full items-center h-full">
                    <h1 className="text-3xl md:text-4xl font-black">Change Password</h1>
                    <p className="text-center text-sm md:text-base text-[#5B5B5B] max-w-md mx-auto">
                        Enter your current password and set a new secure password.
                    </p>
                    <form className="space-y-4 w-full max-w-md" onSubmit={handleSubmit}>
                        <PasswordInput
                            label="Current Password"
                            name="currentPassword"
                            placeholder="Current password"
                            value={form.currentPassword}
                            onChange={onChange}
                            className="h-17"
                        />
                        <div>
                            <PasswordInput
                                label="New Password"
                                name="newPassword"
                                placeholder="New password"
                                value={form.newPassword}
                                onChange={onChange}
                                className="h-17"
                            />
                            {passwordError && <p className="text-sm text-red-500 mt-1">{passwordError}</p>}
                            {!passwordError && form.newPassword && validation.isValid && (
                                <p className="text-sm text-green-600 mt-1">✓ Password is strong</p>
                            )}
                            {!form.newPassword && (
                                <p className="text-sm text-gray-500 mt-1">
                                    Password must contain: 8+ characters, uppercase, lowercase, number, and special character
                                </p>
                            )}
                        </div>
                        <Button className="bg-Green_primary w-full" disabled={disabled}>
                            {changePasswordResponse?.isLoading ? (
                                <IconLoader2 className="w-4 h-4 ml-2 animate-spin" />
                            ) : (
                                'Update Password'
                            )}
                        </Button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default ChangePasswordComponent;


