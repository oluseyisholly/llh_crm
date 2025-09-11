'use client';

import { Input, Textarea } from '@packages/ui';
import React, { useEffect } from 'react';
import { useGetAllPermissions } from '@llh/hooks/role/api';
import PermissionComponent, { Permissions } from './permissionElement';
import { CustomButton } from '@llh/components/general/_component/CustomButton';
import useFormData from '@llh/hooks/useFormData';
import useCreateUpdateRole from '@llh/hooks/role/api/useCreateUpdateRole';
import { RoleRequest } from '@llh/_shared/namespace/role';
import { RequestsType } from '@llh/_shared/namespace/request';
import useApiRequests from '@llh/hooks/requests';

const AddRequestForm = () => {
    const initialState = {
        description: ''
    };

    const { handleChange, formData, setFormData } = useFormData<Partial<RequestsType>>({
        initialState
    });
    const { handleCreateRequest, isCreateLoading } = useApiRequests({ formData });

    return (
        <div className={`grid grid-cols-2  gap-[16px] pb-[10px]`}>
            <div className="flex flex-col gap-[24px] justify-between h-full max-w-[400px]">
                <div className="flex flex-col gap-[24px]">
                    {/* <Input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder=" Name"
                        label="Name"
                        className="space-y-2 w-full"
                    /> */}
                    <Textarea
                        label="Description"
                        value={formData.description}
                        onChange={handleChange}
                        className="space-y-2 w-full"
                        name="description"
                    />
                </div>
                <CustomButton
                    disabled={isCreateLoading}
                    className="w-[172px] mt-[100px]"
                    variant={'primary'}
                    onClick={() => handleCreateRequest()}
                >
                    {'Create Request'}
                </CustomButton>
            </div>
        </div>
    );
};

export default AddRequestForm;
