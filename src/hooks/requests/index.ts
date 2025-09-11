import { RequestsType } from '@llh/_shared/namespace/request';
import { useAppDispatch } from '@llh/redux/store';
import { useCreateRequestMutation, useDeclineRequestMutation, useTreatRequestMutation } from '@llh/services/request';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';

interface useCreateUpdateRequestTypes {
    formData: Partial<RequestsType>;
}

export default function useApiRequests({ formData }: useCreateUpdateRequestTypes) {
    const [openDelete, setOpenDelete] = useState(false);

    const { id, description } = formData;

    const [createRequest, { isLoading: isCreateLoading }] = useCreateRequestMutation();
    const [treatRequest, { isLoading: isTreatLoading }] = useTreatRequestMutation();
    const [declineRequest, { isLoading: isDeclineLoading }] = useDeclineRequestMutation();

    const router = useRouter();
    const dispatch = useAppDispatch();

    const handleCreateRequest = async () => {
        try {
            if (!formData.name) {
                toast.error('Name is required');
                return;
            }
            const result = await createRequest({ payload: formData as RequestsType }).unwrap();
            router.push('/management');
            toast.success('Success');
            return result;
        } catch (error: any) {
            console.log(error);
            toast.error(error?.data?.message || 'An Error Occured');
        }
    };

    // const handleDeleteRequest = async () => {
    //     try {
    //         const result = await deleteRequest(id).unwrap();

    //         toast.success('Success');
    //         router.push('/management');
    //         setOpenDelete(false);
    //         return result;
    //     } catch (error: any) {
    //         console.log(error);
    //         toast.error(error?.data?.message || 'An Error Occured');
    //     }
    // };

    const handleTreatRequest = async () => {
        try {
            const result = await treatRequest(id as string).unwrap();

            // dispatch(updateIsActive(!isActive));
            router.push('/management');
            toast.success('Success');
            return result;
        } catch (error: any) {
            console.log(error);
            toast.error(error?.data?.message || 'An Error Occured');
        }
    };

    const handleDeclineRequest = async () => {
        try {
            const result = await declineRequest({ payload: formData as RequestsType }).unwrap();

            // dispatch(updateIsActive(!isActive));
            router.push('/management');
            toast.success('Success');
            return result;
        } catch (error: any) {
            console.log(error);
            toast.error(error?.data?.message || 'An Error Occured');
        }
    };

    return {
        handleCreateRequest,
        isCreateLoading,
        handleTreatRequest,
        isTreatLoading,
        handleDeclineRequest,
        isDeclineLoading
    };
}
