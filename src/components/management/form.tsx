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

const ManagementForm = ({ _data }) => {
    const initialState = {
        firstName: '',
        lastName: '',
        email: '',
        roleId: '',
        phoneNumber: '',
        gender: '',
        password: ''
    };

    const { data, isLoading } = useGetAllRoles();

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
    const { handleCreateAdmin, isCreateLoading } = useCreateUpdateAdmin({ formData, isUpdate: !!_data });

    return (
        <div className={` gap-[16px] pb-[80px]`}>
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
                <Input
                    label="Phone Number"
                    name="phoneNumber"
                    type={'tel'}
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    className="space-y-2 w-full"
                    placeholder={'+234567899009'}
                />

                {/* <Input
                    label="Gender"
                    name="gender"
                    type={'text'}
                    value={formData.gender}
                    onChange={handleChange}
                    className="space-y-2 w-full"
                /> */}
                <LLHSelect
                    label="Gender"
                    name="gender"
                    onChange={handleChange}
                    value={formData.gender}
                    className="space-y-2 w-full"
                    // defaultValue={data?.country}
                    options={genderOptions}
                />
                <LLHSelect
                    label="Role"
                    name="roleId"
                    onChange={handleChange}
                    value={formData.roleId}
                    className="space-y-2 w-full"
                    // defaultValue={data?.country}
                    options={roleOptions}
                />
                {!!!_data && (
                    <PasswordInput
                        label="Password"
                        value={formData.password}
                        onChange={handleChange}
                        name="password"
                        className="space-y-2 w-full"
                    />
                )}

                <div className="pt-[40px]">
                    <CustomButton
                        disabled={isCreateLoading || isLoading}
                        className=""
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
