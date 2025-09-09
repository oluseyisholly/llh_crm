'use client';

import CustomLoader from '@llh/components/general/_component/Loader';
import { buildPermissionLabel } from '@llh/utils/permissions';
import { Checkbox } from '@packages/ui';
type PermissionComponentType = {
    data: Permissions[];
    handleCheckChange: (a: string, b: boolean, c: number) => void;
    isLoading: boolean;
};

export interface Permissions {
    module: string;
    permissions: SubPermissions;
}

interface SubPermissions {
    canCreate: boolean;
    canView: boolean;
    canUpdate: boolean;
    canDelete: boolean;
}
export default function PermissionComponent({ data, handleCheckChange, isLoading }: PermissionComponentType) {
    console.log(data);

    return (
        <div className="flex flex-col gap-[24px] overflow-y-scroll h-[calc(100vh-270px)] ">
            <h3 className="text-[18px] font-[500] mb-[24px]">Permissions</h3>

            {isLoading ? (
                <CustomLoader className={'block'} />
            ) : (
                <>
                    {data.map((item, index) => {
                        const arr = Object.entries(item.permissions);

                        return (
                            <div className="flex flex-col gap-[24px]" key={index}>
                                <p className="text-[16px] font-[500] capitalize">{item.module}</p>
                                <div className="space-y-[24px]">
                                    {arr.map((item2) => (
                                        <Checkbox
                                            key={item2[0]}
                                            label={buildPermissionLabel(item2[0], item.module)}
                                            checked={item2[1]}
                                            onCheckedChange={() => handleCheckChange(item2[0], item2[1], index)}
                                        />
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </>
            )}

            {/* <p className="text-[16px] font-[500]">Agent</p>
            <div className="space-y-[24px]">
                {permissions.map((item) => (
                    <Checkbox label={item.description} checked={checked} onCheckedChange={() => setChecked(!checked)} />
                ))}
            </div> */}
        </div>
    );
}
