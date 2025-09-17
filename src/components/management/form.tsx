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

const ManagementForm = ({ _data }) => {
    const initialState = {
        firstName: '',
        lastName: '',
        email: '',
        roleId: '',
        phoneNumber: '',
        gender: '',
        password: '',
        countryCode: ''
    };

    const { data, isLoading } = useGetAllRoles();
    const { phoneCodes } = useCountryStateSelectors({});
    const [passwordIsGood, setPasswordisGood] = useState(false);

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
    });

    const { handleCreateAdmin, isCreateLoading } = useCreateUpdateAdmin({
        formData,
        isUpdate: !!_data
    });

    // --- Password Strength Logic ---
    const [passwordStrength, setPasswordStrength] = useState({
        label: '',
        color: ''
    });

    useEffect(() => {
        if (!_data) {
            setPasswordStrength(getPasswordStrength(formData.password || ''));
        }
    }, [formData.password]);

    const getPasswordStrength = (password: string) => {
        if (!password) return { label: '', color: '' };

        const hasNumber = /\d/.test(password);
        const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
        const isLongEnough = password.length >= 8;

        let score = 0;
        if (isLongEnough) score++;
        if (hasNumber) score++;
        if (hasSpecial) score++;

        setPasswordisGood(score >= 2);

        switch (score) {
            case 0:
                return { label: 'Password is too weak', color: 'text-red-500' };
            case 1:
                return { label: 'Password is weak', color: 'text-orange-500' };
            case 2:
                return { label: 'Password is fair', color: 'text-yellow-500' };
            case 3:
                return { label: 'Password is strong', color: 'text-green-500' };
            default:
                return { label: '', color: '' };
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

                {!!!_data && (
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
                        disabled={isCreateLoading || isLoading || !passwordIsGood || !formData.roleId}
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
