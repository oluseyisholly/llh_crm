import { useCreateRoleMutation, useUpdateRoleMutation } from '@llh/services/roles';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export default function useCreateUpdateRole({ formData, isUpdate = false }) {
    const [createRole, { isLoading: isCreateLoading }] = useCreateRoleMutation();
    const [updateRole, { isLoading: isUpdateLoading }] = useUpdateRoleMutation();

    const router = useRouter();

    const handleCreateRole = async () => {
        try {
            const result = isUpdate
                ? await updateRole({
                      payload: {
                          permission: formData.permission,
                          name: formData.name,
                          description: formData.description,
                          department: formData.department,
                          id: formData.id
                      }
                  }).unwrap()
                : await createRole({ payload: formData }).unwrap();
            router.push('/management/role');

            toast.success('Success');
            return result;
        } catch (error: any) {
            toast.error(error?.message || 'An Error Occurred');
        }
    };

    return {
        handleCreateRole,
        isCreateLoading,
        isUpdateLoading
    };
}
