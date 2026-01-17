import { AdminTypes } from '@llh/_shared/namespace/admin';
import { updateIsActive } from '@llh/redux/slices/admin';
import { useAppDispatch } from '@llh/redux/store';
import {
    useCreateAdminMutation,
    useDeActivateAdminMutation,
    useDeleteAdminMutation,
    useUpdateAdminMutation
} from '@llh/services/admin';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';

interface useCreateUpdateAdminTypes {
    isUpdate: boolean;
    formData: AdminTypes;
}

export default function useCreateUpdateDeleteAdmin({ formData, isUpdate = false }: useCreateUpdateAdminTypes) {
    const [openDelete, setOpenDelete] = useState(false);
    const [openDeActivate, setOpenDeActivate] = useState(false);

    const [createAdmin, { isLoading: isCreateLoading }] = useCreateAdminMutation();
    const [updateAdmin, { isLoading: isUpdateLoading }] = useUpdateAdminMutation();
    const [deleteAdmin, { isLoading: isDeleteLoading }] = useDeleteAdminMutation();
    const [deActivateAdmin, { isLoading: isDeActivateLoading }] = useDeActivateAdminMutation();

    const router = useRouter();
    const dispatch = useAppDispatch();

    const { firstName, lastName, email, gender, phoneNumber, password, roleId, id, isActive , countryCode} = formData;

    const handleCreateAdmin = async () => {
        try {
            const result = isUpdate
                ? await updateAdmin({
                      payload: {countryCode, firstName, lastName, email, gender, phoneNumber, password, roleId, id }
                  }).unwrap()
                : await createAdmin({ 
                      payload: {
                          ...formData,
                          // Only include password if it's not undefined/empty
                          ...(password && password.trim() !== '' ? { password } : {})
                      }
                  }).unwrap();

            router.push('/management');

            toast.success('Success');
            return result;
        } catch (error: any) {
            console.log(error);
            toast.error(error?.data?.message || 'An Error Occurred');
        }
    };

    const handleDeleteAdmin = async () => {
        try {
            const result = await deleteAdmin(id).unwrap();

            toast.success('Success');
            router.push('/management');
            setOpenDelete(false);
            return result;
        } catch (error: any) {
            console.log(error);
            toast.error(error?.data?.message || 'An Error Occurred');
        }
    };

    const handleDeActivateAdmin = async () => {
        try {
            const result = await deActivateAdmin(id).unwrap();

            dispatch(updateIsActive(!isActive));
            setOpenDeActivate(false);
            router.push('/management/view');
            toast.success('Success');
            return result;
        } catch (error: any) {
            console.log(error);
            toast.error(error?.data?.message || 'An Error Occurred');
        }
    };

    return {
        handleCreateAdmin,
        isCreateLoading,
        isUpdateLoading,
        handleDeleteAdmin,
        isDeleteLoading,
        handleDeActivateAdmin,
        isDeActivateLoading,
        openDelete,
        openDeActivate,
        setOpenDeActivate,
        setOpenDelete
    };
}
