import { useCreateRoleMutation, useUpdateRoleMutation } from '@llh/services/roles';
import { toast } from 'sonner';

export default function useCreateUpdateRole({ formData, isUpdate = false }) {
    const [createRole, { isLoading: isCreateLoading }] = useCreateRoleMutation();
    const [updateRole, { isLoading: isUpdateLoading }] = useUpdateRoleMutation();

    const handleCreateRole = async () => {
        try {
            const result = isUpdate
                ? await updateRole({
                      payload: {
                          permission: formData.permission,
                          name: formData.name,
                          description: formData.description,
                          id: formData.id
                      }
                  }).unwrap()
                : await createRole({ payload: formData }).unwrap();

            console.log(result);
            toast.success('Success');
            return result;
        } catch (error: any) {
            toast.error(error?.message || 'An Error Occured');
        }
    };

    return {
        handleCreateRole,
        isCreateLoading,
        isUpdateLoading
    };
}
