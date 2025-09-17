"use client";
import { Label } from "@packages/ui";
import { useAppSelector } from "@llh/redux/store";
import { formatDateTime } from "@packages/utils/dateFormater";
import { CustomButton } from "../general/_component/CustomButton";
import { AlertDialog } from "@radix-ui/react-alert-dialog";
import { AlertDialogTrigger } from "@packages/alert-dialog";
import CustomAlert from "../general/_component/CustomAlert";
import useCreateUpdateDeleteAdmin from "@llh/hooks/admin/useCreateUpdateDeleteAdmin";
import { actionKeys, findAction, ModuleKeys } from "@llh/utils/permissions";

export default function ViewEmployeeDetails() {
  const { admin: data, permission: permissionData } = useAppSelector(
    (state) => state
  );

  const canDeleteAdmin = findAction(
    ModuleKeys.admin,
    actionKeys.canDelete,
    permissionData
  );

  const {
    id,
    firstName,
    lastName,
    email,
    roleId,
    phoneNumber,
    countryCode,
    gender,
    password,
    roleData,
    createdAt,
    isActive,
  } = data;

  const {
    handleDeleteAdmin,
    isDeleteLoading,
    handleDeActivateAdmin,
    isDeActivateLoading,
    openDelete,
    openDeActivate,
    setOpenDeActivate,
    setOpenDelete,
  } = useCreateUpdateDeleteAdmin({
    formData: data,
  });

  console.log(openDeActivate);

  return (
    <div>
      <div className="grid grid-cols-2 ">
        <div>
          <div className="mb-8">
            <Label className="text-black/50">Full Name</Label>
            <p className="text-[20px] font-[500]">{`${firstName || "N/A"} ${
              lastName || ""
            }`}</p>{" "}
          </div>

          <div className="mb-8">
            <Label className="text-black/50">Phone Number</Label>
            <p className="text-[20px] font-[500]">{`${countryCode}${phoneNumber}`}</p>
          </div>

          <div className="mb-8">
            <Label className="text-black/50">Email Address</Label>
            <p className="text-[20px] font-[500]">{email}</p>
          </div>

          <div className="mb-8">
            <Label className="text-black/50">Date Added</Label>
            <p className="text-[20px] font-[500]">
              {formatDateTime(createdAt)}
            </p>
          </div>

          <div className="mb-8">
            <Label className="text-black/50">Last Interaction</Label>
            <p className="text-[20px] font-[500]">
              {formatDateTime(createdAt)}
            </p>
          </div>
        </div>

        <div>
          <div className="mb-8">
            <Label className="text-black/50">Role</Label>
            <p className="text-[20px] font-[500]">{roleData?.name}</p>
          </div>

          <div className="mb-8">
            <Label className="text-black/50">Gender</Label>
            <p className="text-[20px] font-[500] capitalize">{gender}</p>
          </div>

          <div className="mb-8">
            <Label className="text-black/50">Password</Label>
            <p className="text-[20px] font-[500]">{"***************"}</p>
          </div>
        </div>
      </div>
      {canDeleteAdmin && (
        <div className="flex gap-[16px] pt-[20px]">
          <AlertDialog open={openDelete} onOpenChange={setOpenDelete}>
            <AlertDialogTrigger>
              <CustomButton className="w-[170px]" variant={"danger"}>
                Delete
              </CustomButton>
            </AlertDialogTrigger>
            <CustomAlert
              action="Delete"
              title={"Are you sure you want to delete this Admin record?"}
              handleAction={handleDeleteAdmin}
              isLoading={isDeleteLoading}
            />
          </AlertDialog>

          <AlertDialog open={openDeActivate} onOpenChange={setOpenDeActivate}>
            {isActive ? (
              <AlertDialogTrigger>
                <CustomButton className="w-[170px]" variant={"ordinary"}>
                  Deactivate
                </CustomButton>
              </AlertDialogTrigger>
            ) : (
              <CustomButton
                onClick={handleDeActivateAdmin}
                className="w-[170px]"
                variant={"outline"}
              >
                Activate
              </CustomButton>
            )}
            <CustomAlert
              title={"Are you sure you want to deactivate this Admin record?"}
              handleAction={handleDeActivateAdmin}
              isLoading={isDeActivateLoading}
            />
          </AlertDialog>
        </div>
      )}
    </div>
  );
}
