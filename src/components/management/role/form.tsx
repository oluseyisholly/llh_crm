'use client';

import { Input, Textarea } from '@packages/ui';
import React, { useEffect } from 'react';
import { useGetAllPermissions } from '@llh/hooks/role/api';
import PermissionComponent, { Permissions } from './permissionElement';
import { CustomButton } from '@llh/components/general/_component/CustomButton';
import useFormData from '@llh/hooks/useFormData';
import useCreateUpdateRole from '@llh/hooks/role/api/useCreateUpdateRole';
import { RoleRequest } from '@llh/_shared/namespace/role';

const Form = ({ _data }) => {
    console.log(_data);

    const initialState = {
        description: '',
        name: '',
        department: '',
        permission: []
    };

    const { data, isLoading } = useGetAllPermissions();
    const { handleChange, formData, setFormData } = useFormData<RoleRequest>({
        initialState: _data ? _data : initialState
    });
    const { handleCreateRole, isCreateLoading } = useCreateUpdateRole({ formData, isUpdate: !!_data });

    useEffect(() => {
        const result = (_data ? _data.permission : data) || [];
        setFormData({ ...formData, permission: result });
    }, [isLoading]);

    const handleCheckChange = (key: string, value: boolean, index: number) => {
        setFormData((initial) => {
            const newInitial = [...initial.permission];

            // clone the object at index
            const updatedItem = { ...newInitial[index] };

            // clone the permissions object
            updatedItem.permissions = { ...updatedItem.permissions };

            // toggle the value
            updatedItem.permissions[key] = !value;

            // put the updated item back
            newInitial[index] = updatedItem;

            return { ...initial, permission: newInitial };
        });
    };

    return (
        <div className={`grid grid-cols-2  gap-[16px] pb-[10px]`}>
            <div className="flex flex-col gap-[24px] justify-between h-full max-w-[400px]">
                <div className="flex flex-col gap-[24px]">
                    <Input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder=" Name"
                        label="Name"
                        className="space-y-2 w-full"
                    />
                    <Input
                        type="text"
                        name="department"
                        value={formData.department || ''}
                        onChange={handleChange}
                        placeholder="Department"
                        label="Department"
                        className="space-y-2 w-full"
                    />
                    <Textarea
                        label="Description"
                        value={formData.description}
                        onChange={handleChange}
                        className="space-y-2 w-full"
                        name="description"
                    />
                </div>
                <CustomButton
                    disabled={isCreateLoading || isLoading}
                    className=""
                    variant={'primary'}
                    onClick={() => handleCreateRole()}
                >
                    {_data ? 'Update Role' : 'Add Role'}
                </CustomButton>
            </div>
            <PermissionComponent
                data={formData.permission}
                handleCheckChange={handleCheckChange}
                isLoading={isLoading}
            />
            <div></div>
        </div>
    );
};

export default Form;
