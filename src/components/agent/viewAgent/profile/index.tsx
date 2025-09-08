'use client';
import BackButton from '@llh/components/general/backbutton';
import StatusBar from '@packages/statusBar';
import { Label } from '@packages/ui';
import { useAppSelector } from '@llh/redux/store';
import { formartToNaira } from '@llh/utils';
import { formatDateTime } from '@packages/utils/dateFormater';
import { CustomButton } from '@llh/components/general/_component/CustomButton';

export default function AgentProfile() {
    const { trxId, investor, amount, createdAt, subDistrict } = useAppSelector((state) => state.transaction);

    return (
        <div>
            <div className="grid grid-cols-2 mt-6">
                <div>
                    <div className="mb-8">
                        <p className="text-[24px] font-[600]">Joseph Ajayi</p>
                    </div>

                    <div className="mb-8">
                        <Label className="text-black/50">Email Address</Label>
                        <p className="text-[20px] font-[500] ">{trxId || 'N/A'}</p>
                    </div>

                    <div className="mb-8">
                        <Label className="text-black/50">Phone Number</Label>
                        <p className="text-[20px] font-[500]">{`${investor?.firstName || 'N/A'} ${
                            investor?.lastName || ''
                        }`}</p>
                    </div>

                    <div className="mb-8">
                        <Label className="text-black/50">City</Label>
                        <p className="text-[20px] font-[500]">{formartToNaira(amount)}</p>
                    </div>

                    <div className="mb-8">
                        <Label className="text-black/50">Country</Label>
                        <p className="text-[20px] font-[500]">{'10'}</p>
                    </div>
                    <div className="mb-8 flex flex-col gap-2">
                        <Label className="text-black/50">Status</Label>
                        <StatusBar variant="verified" />
                    </div>

                    <div className="flex justify-center gap-[16px]  pt-[76px]">
                        <CustomButton className="w-[172px]" variant={'danger'}>
                            Delete
                        </CustomButton>
                        <CustomButton className="w-[172px]" variant={'outline'}>
                            Deactivate
                        </CustomButton>
                    </div>
                </div>
            </div>
        </div>
    );
}
