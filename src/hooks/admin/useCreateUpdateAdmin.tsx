import { AdminTypes } from '@llh/_shared/namespace/admin';
import { useCreateAdminMutation, useUpdateAdminMutation } from '@llh/services/admin';
import { toast } from 'sonner';

interface useCreateUpdateAdminTypes {
    isUpdate: boolean;
    formData: AdminTypes;
}

export default function useCreateUpdateAdmin({ formData, isUpdate = false }: useCreateUpdateAdminTypes) {
    const [createAdmin, { isLoading: isCreateLoading }] = useCreateAdminMutation();
    const [updateAdmin, { isLoading: isUpdateLoading }] = useUpdateAdminMutation();
    const { firstName, lastName, email, gender, phoneNumber, password, roleId, id } = formData;

    const handleCreateAdmin = async () => {
        try {
            const result = isUpdate
                ? await updateAdmin({
                      payload: { firstName, lastName, email, gender, phoneNumber, password, roleId, id }
                  }).unwrap()
                : await createAdmin({ payload: formData }).unwrap();

            console.log(result);
            toast.success('Success');
            return result;
        } catch (error: any) {
            console.log(error);
            toast.error(error?.data?.message || 'An Error Occured');
        }
    };

    return {
        handleCreateAdmin,
        isCreateLoading,
        isUpdateLoading
    };
}
