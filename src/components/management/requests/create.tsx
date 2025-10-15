'use client';

import { Input, Textarea } from '@packages/ui';
import { CustomButton } from '@llh/components/general/_component/CustomButton';
import useFormData from '@llh/hooks/useFormData';
import { RequestsType } from '@llh/_shared/namespace/request';
import useApiRequests from '@llh/hooks/requests';
import { LLHSelect } from '@packages/ui/select-new';
import { useGetAllRoles } from '@llh/hooks/role/api/useGetAllRoles';

const AddRequestForm = () => {
    const initialState = {
        description: '',
        roleId: ''
    };

    const { handleChange, formData, setFormData } = useFormData<Partial<RequestsType>>({
        initialState
    });
    const { handleCreateRequest, isCreateLoading } = useApiRequests({ formData });

    const { data, isLoading } = useGetAllRoles();

    const roleOptions = ((data?.edges as any[]) || []).map((item) => ({
        value: item.id,
        label: item.name
    }));

    const requestTypeArrayOptions = [
        {
            value: 'customer',
            label: 'customer'
        },
        {
            value: 'agent',
            label: 'agent'
        },
        {
            value: 'employee',
            label: 'employee'
        },
        {
            value: 'inventory',
            label: 'inventory'
        }
    ];

    const requestTypeOptionsArrayOptions = [
        {
            value: 'update',
            label: 'Update'
        },
        {
            value: 'create',
            label: 'Creation'
        },
        {
            value: 'delete',
            label: 'Deletion'
        },
        {
            value: 'approve',
            label: 'Approval'
        }
    ];

    return (
        <div className={`grid grid-cols-2  gap-[16px] pb-[10px]`}>
            <div className="flex flex-col gap-[24px] justify-between h-full max-w-[400px]">
                <div className="flex flex-col gap-[24px]">
                    <Input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder=""
                        label="Name Of Customer/Client"
                        className="space-y-2 w-full"
                    />
                    <Input
                        type="text"
                        name="customerId"
                        value={formData.customerId}
                        onChange={handleChange}
                        placeholder=""
                        label="Customer Id"
                        className="space-y-2 w-full"
                    />
                    <LLHSelect
                        label="Request Type"
                        name="requestType"
                        onChange={handleChange}
                        value={formData.requestType}
                        className="space-y-2 w-full"
                        // defaultValue={data?.country}
                        options={requestTypeArrayOptions}
                    />
                    <LLHSelect
                        label="Request Type Options"
                        name="requestTypeOption"
                        onChange={handleChange}
                        value={formData.requestTypeOption}
                        className="space-y-2 w-full"
                        // defaultValue={data?.country}
                        options={requestTypeOptionsArrayOptions}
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
                    <Textarea
                        label="Description"
                        value={formData.description}
                        onChange={handleChange}
                        className="space-y-2 w-full bg-white"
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
