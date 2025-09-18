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
