'use client';

import { useGetAllRoles } from '@llh/hooks/role/api/useGetAllRoles';
import useFormData from '@llh/hooks/useFormData';
import { Input } from '@packages/ui';
import { LLHSelect } from '@packages/ui/select-new';
import { AdminTypes } from './types';
import useCreateUpdateAdmin from '@llh/hooks/admin/useCreateUpdateDeleteAdmin';
import { CustomButton } from '../general/_component/CustomButton';
import { PasswordInput } from '../_shared';
import { gender } from '@llh/utils';
import { useCountryStateSelectors } from '../_shared/containers/country-select/country';
import { useState, useEffect } from 'react';
import { useAppSelector } from '@llh/redux/store';
import { useAuth } from '@llh/hooks/auth';
import { toast } from 'sonner';

const ManagementForm = ({ _data }) => {
    const initialState = {
        firstName: '',
        lastName: '',
        email: '',
        roleId: '',
        phoneNumber: '',
        gender: '',
        password: '',
        countryCode: '',
        currentPassword: '',
        newPassword: ''
    };

    const { data, isLoading } = useGetAllRoles();
    const { phoneCodes } = useCountryStateSelectors({});
    const [passwordIsGood, setPasswordisGood] = useState(false);
    const [passwordChangeMode, setPasswordChangeMode] = useState(false);
    const [newPasswordIsGood, setNewPasswordIsGood] = useState(false);
    
    // Get current logged-in user
    const currentUser = useAppSelector((state) => state.auth.authData);
    const { changePassword } = useAuth();
    
    // Check if editing own profile
    const isEditingOwnProfile = _data && currentUser && _data.id === currentUser.id;
    
    // Check if user is using default password (from Redux auth meta or localStorage fallback)
    const isDefaultPassword = (currentUser as any)?.meta?.isDefaultPassword || (typeof window !== 'undefined' && localStorage.getItem('llh-default-pw') === '1');

    const roleOptions = ((data?.edges as any[]) || []).map((item) => ({
        value: item.id,
        label: item.name
    }));

    const genderOptions = (gender as any[]).map((item) => ({
        value: item.id,
        label: item.name
    }));

    const { handleChange, formData, setFormData } = useFormData<AdminTypes>({
        initialState: _data ? _data : initialState
    }) as any;

    const { handleCreateAdmin, isCreateLoading } = useCreateUpdateAdmin({
        formData,
        isUpdate: !!_data
    });

    // --- Password Strength Logic ---
    const [passwordStrength, setPasswordStrength] = useState({
        label: '',
        color: ''
    });
    const [newPasswordStrength, setNewPasswordStrength] = useState({
        label: '',
        color: ''
    });

    useEffect(() => {
        if (!_data) {
            setPasswordStrength(getPasswordStrength(formData.password || ''));
        }
        if (passwordChangeMode) {
            setNewPasswordStrength(getPasswordStrength(formData.newPassword || ''));
        }
    }, [formData.password, formData.newPassword, passwordChangeMode]);

    const getPasswordStrength = (password: string) => {
        if (!password) return { label: '', color: '' };

        const hasUpperCase = /[A-Z]/.test(password);
        const hasLowerCase = /[a-z]/.test(password);
        const hasNumber = /\d/.test(password);
        const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
        const isLongEnough = password.length >= 8;

        let score = 0;
        if (isLongEnough) score++;
        if (hasUpperCase) score++;
        if (hasLowerCase) score++;
        if (hasNumber) score++;
        if (hasSpecial) score++;

        const isValid = isLongEnough && hasUpperCase && hasLowerCase && hasNumber && hasSpecial;

        if (passwordChangeMode) {
            setNewPasswordIsGood(isValid);
        } else {
            setPasswordisGood(isValid);
        }

        if (score < 3) {
            return { label: 'Password is too weak', color: 'text-red-500' };
        } else if (score === 3) {
            return { label: 'Password is weak', color: 'text-orange-500' };
        } else if (score === 4) {
            return { label: 'Password is fair', color: 'text-yellow-500' };
        } else if (score === 5) {
            return { label: 'Password is strong', color: 'text-green-500' };
        }
        return { label: '', color: '' };
    };

    const handlePasswordChange = async () => {
        if (!formData.currentPassword || !formData.newPassword) {
            return;
        }

        if (!newPasswordIsGood) {
            return;
        }

        try {
            console.log('Attempting password change with payload:', {
                currentPassword: formData.currentPassword,
                newPassword: formData.newPassword
            });
            
            const result = await changePassword({
                payload: {
                    currentPassword: formData.currentPassword,
                    newPassword: formData.newPassword
                }
            }).unwrap();
            
            console.log('Password change successful:', result);
            
            // Show success toast with backend message
            toast.success((result as any)?.message || 'Password changed successfully!');
            
            // If changing default password, clear flag and redirect to dashboard after success
            if (isDefaultPassword) {
                try { localStorage.removeItem('llh-default-pw'); } catch {}
                setTimeout(() => {
                    window.location.href = '/home';
                }, 1200);
            }
            
            // Reset password change form
            setFormData(prev => ({
                ...prev,
                currentPassword: '',
                newPassword: ''
            }));
            setPasswordChangeMode(false);
        } catch (error: any) {
            console.error('Password change failed:', error);
            // Show error toast
            toast.error(error?.data?.message || error?.message || 'Failed to change password. Please try again.');
        }
    };

    const handleFurtherChange = (e) => {
        if (e.target.value === '0' && formData.phoneNumber === '') return;
        handleChange(e);
    };

    return (
        <div className="gap-[16px] pb-[80px]">
            <div className="flex flex-col gap-[24px] max-w-[400px]">
                <Input
                    label="First Name"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="space-y-2 w-full"
                />
                <Input
                    label="Last Name"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="space-y-2 w-full"
                />
                <Input
                    label="Email Address"
                    type={'email'}
                    value={formData.email}
                    name="email"
                    className="space-y-2 w-full"
                    onChange={handleChange}
                />

                <div className="flex gap-1 w-full">
                    <LLHSelect
                        label="Code"
                        name="countryCode"
                        options={phoneCodes.map((code) => ({
                            label: code.startsWith('+') ? code : `+${code}`,
                            value: code.startsWith('+') ? code : `+${code}`
                        }))}
                        onChange={handleChange}
                        value={formData.countryCode}
                    />
                    <Input
                        label="Phone Number"
                        placeholder="Phone Number"
                        name="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={handleFurtherChange}
                        type="number"
                        className="space-y-2 w-full"
                    />
                </div>

                <LLHSelect
                    label="Gender"
                    name="gender"
                    onChange={handleChange}
                    value={formData.gender}
                    className="space-y-2 w-full"
                    options={genderOptions}
                />
                <LLHSelect
                    label="Role"
                    name="roleId"
                    onChange={handleChange}
                    value={formData.roleId}
                    className="space-y-2 w-full"
                    options={roleOptions}
                />

                {/* Default password notice with redirect to standalone change-password page */}
                {isEditingOwnProfile && isDefaultPassword && (
                    <div className="space-y-4">
                        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                            <div className="text-sm text-yellow-700">
                                You are currently using a default password. Please update it to continue securely.
                            </div>
                        </div>
                        <CustomButton
                            variant="outline"
                            onClick={() => (window.location.href = '/auth/change-password')}
                            className="w-full"
                        >
                            Change Password
                        </CustomButton>
                    </div>
                )}

                {/* New Employee Password Field */}
                {!!!_data && formData.roleId && !(() => {
                    const selected = roleOptions.find(role => role.value === formData.roleId)
                    const label = selected?.label?.toLowerCase() || ''
                    return label.includes('agent') || label.includes('super admin')
                })() && (
                    <div>
                        <PasswordInput
                            label="Password"
                            value={formData.password}
                            onChange={handleChange}
                            name="password"
                            className="space-y-2 w-full"
                        />
                        {passwordStrength.label && (
                            <p className={`mt-2 text-sm font-medium lowercase ${passwordStrength.color}`}>
                                {passwordStrength.label}
                            </p>
                        )}
                    </div>
                )}

                <div className="pt-[40px]">
                    <CustomButton
                        disabled={(() => {
                            if (_data) {
                                return (
                                    isCreateLoading ||
                                    isLoading ||
                                    !formData.roleId
                                )
                            }
                            
                            const selectedRole = roleOptions.find(role => role.value === formData.roleId)
                            const label = selectedRole?.label?.toLowerCase() || ''
                            const isPasswordOptional = label.includes('agent') || label.includes('super admin')
                            
                            
                            const passwordFieldShown = !!!_data && formData.roleId && !isPasswordOptional
                            const requirePassword = passwordFieldShown && !passwordIsGood
                            
                            return (
                                isCreateLoading ||
                                isLoading ||
                                !formData.roleId ||
                                requirePassword
                            )
                        })()}
                        variant={'primary'}
                        onClick={() => handleCreateAdmin()}
                    >
                        {_data ? 'Update Employee' : 'Add Employee'}
                    </CustomButton>
                </div>
            </div>
        </div>
    );
};

export default ManagementForm;
