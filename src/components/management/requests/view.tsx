'use client';
import { Label } from '@packages/ui';
import { useAppSelector } from '@llh/redux/store';
import { formatDateTime } from '@packages/utils/dateFormater';
import { CustomButton } from '../../general/_component/CustomButton';
import { AlertDialog } from '@radix-ui/react-alert-dialog';
import { AlertDialogTrigger } from '@packages/alert-dialog';
import CustomAlert from '../../general/_component/CustomAlert';
import useApiRequests from '@llh/hooks/requests';
import StatusBar from '@packages/statusBar';
import { useRouter } from 'next/navigation';
import { actionKeys, findAction, ModuleKeys } from '@llh/utils/permissions';
import { findRequestType, findRequestTypeOption } from '@llh/utils';

export default function ViewRequestDetails() {
    const data = useAppSelector((state) => state.request);
    const { authData } = useAppSelector((state) => state.auth);

    const router = useRouter();

    // const permissionData = useAppSelector((state) => state.permission);
    // const canTreatRequest = findAction(ModuleKeys.request, actionKeys.canTreat, permissionData);

    const {
        id,
        description,
        admin,
        createdAt,
        status,
        declineDescription,
        adminId,
        requestType,
        requestTypeOption,
        name,
        customerId
    } = data;

    const { handleTreatRequest, isTreatLoading } = useApiRequests({
        formData: data
    });

    const handleDecline = () => {
        router.push('/management/decline-request');
    };

    return (
        <div>
            <div className="grid grid-cols-2 ">
                <div>
                    <div className="mb-8">
                        <Label className="text-black/50">Employee Name</Label>
                        <p className="text-[20px] font-[500]">{`${admin?.firstName || 'N/A'} ${
                            admin?.lastName || ''
                        }`}</p>{' '}
                    </div>

                    <div className="mb-8">
                        <Label className="text-black/50">Name of Customer/Client</Label>
                        <p className="text-[20px] font-[500]">{name || 'N/A'}</p>
                    </div>
                     <div className="mb-8">
                        <Label className="text-black/50">Customer Id</Label>
                        <p className="text-[20px] font-[500]">{customerId || 'N/A'}</p>
                    </div>

                    <div className="mb-8">
                        <Label className="text-black/50">Request Type</Label>
                        <p className="text-[20px] font-[500]">{`${findRequestType(requestType)} ${findRequestTypeOption(
                            requestTypeOption
                        )}`}</p>
                    </div>

                    <div className="mb-8">
                        <Label className="text-black/50">Description</Label>
                        <p className="text-[20px] font-[500]">{description}</p>
                    </div>

                    <div className="mb-8">
                        <Label className="text-black/50">Created On</Label>
                        <p className="text-[20px] font-[500]">{formatDateTime(createdAt)}</p>
                    </div>

                    <div className="mb-8">
                        <Label className="text-black/50">Status</Label>
                        <p className="text-[20px] font-[500]">{<StatusBar variant={status as string} />}</p>
                    </div>

                    {declineDescription && status === 'declined' && (
                        <div className="mb-8">
                            <Label className="text-black/50">Reason</Label>
                            <p className="text-[20px] font-[500]">{declineDescription}</p>
                        </div>
                    )}
                </div>

                {/* <div>
                    <div className="mb-8">
                        <Label className="text-black/50">Role</Label>
                        <p className="text-[20px] font-[500]">{roleData?.name}</p>
                    </div>

                    <div className="mb-8">
                        <Label className="text-black/50">Gender</Label>
                        <p className="text-[20px] font-[500]">{'Male'}</p>
                    </div>

                    <div className="mb-8">
                        <Label className="text-black/50">Password</Label>
                        <p className="text-[20px] font-[500]">{'***************'}</p>
                    </div>
                </div> */}
            </div>
            {/* <div className="flex gap-[16px] pt-[20px]">
                <AlertDialog open={openDelete} onOpenChange={setOpenDelete}>
                    <AlertDialogTrigger>
                        <CustomButton className="w-[170px]" variant={'danger'}>
                            Delete
                        </CustomButton>
                    </AlertDialogTrigger>
                    <CustomAlert
                        action="Delete"
                        title={'Are you sure you want to delete this Admin record?'}
                        handleAction={handleDeleteAdmin}
                        isLoading={isDeleteLoading}
                    />
                </AlertDialog>

                <AlertDialog open={openDeActivate} onOpenChange={setOpenDeActivate}>
                    {isActive ? (
                        <AlertDialogTrigger>
                            <CustomButton className="w-[170px]" variant={'ordinary'}>
                                Deactivate
                            </CustomButton>
                        </AlertDialogTrigger>
                    ) : (
                        <CustomButton onClick={handleDeActivateAdmin} className="w-[170px]" variant={'outline'}>
                            Activate
                        </CustomButton>
                    )}
                    <CustomAlert
                        title={'Are you sure you want to deactivate this Admin record?'}
                        handleAction={handleDeActivateAdmin}
                        isLoading={isDeActivateLoading}
                    />
                </AlertDialog>
            </div> */}

            {adminId !== authData?.id && status === 'pending' && (
                <div className="flex gap-[10px]">
                    <CustomButton
                        disabled={isTreatLoading}
                        onClick={() => handleTreatRequest()}
                        className="w-[170px]"
                        variant={'outline'}
                    >
                        Treat
                    </CustomButton>
                    <CustomButton
                        disabled={isTreatLoading}
                        onClick={() => handleDecline()}
                        className="w-[170px]"
                        variant={'danger'}
                    >
                        Decline
                    </CustomButton>
                </div>
            )}
        </div>
    );
}
