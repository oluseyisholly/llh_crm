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
import { useAppSelector } from '@llh/redux/store';

const DeclineRequestForm = () => {
    const initialState = {
        declineDescription: ''
    };

    const data = useAppSelector((state) => state.request);

    const { handleChange, formData, setFormData } = useFormData<Partial<RequestsType>>({
        initialState
    });
    const { handleDeclineRequest, isDeclineLoading } = useApiRequests({ formData: { id: data.id, ...formData } });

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
                        label="Reason"
                        value={formData.declineDescription}
                        onChange={handleChange}
                        className="space-y-2 w-full"
                        name="declineDescription"
                    />
                </div>
                <CustomButton
                    disabled={isDeclineLoading}
                    className="w-[140px] mt-[100px]"
                    variant={'danger'}
                    onClick={() => handleDeclineRequest()}
                >
                    {'Decline'}
                </CustomButton>
            </div>
        </div>
    );
};

export default DeclineRequestForm;
