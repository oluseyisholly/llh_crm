'use client';
import BackButton from '@llh/components/general/backbutton';
import StatusBar from '@packages/statusBar';
import { Label } from '@packages/ui';
import {  useAppSelector } from '@llh/redux/store';
import { formartToNaira } from '@llh/utils';
import { formatDateTime } from '@packages/utils/dateFormater';

export default function ViewTransactions() {
    const { trxId,  investor, amount, createdAt, subDistrict } = useAppSelector((state) => state.transaction);

    return (
        <div>
            <BackButton isArrow={true} title={trxId || 'N/A'} isBadge={true} />

            <div className="grid grid-cols-2 mt-6">
                <div className="mb-8">
                    <Label className="text-black/50">Transaction ID</Label>
                    <p className="text-[20px] font-[500] ">{trxId || 'N/A'}</p>
                </div>

                <div className="mb-8">
                    <Label className="text-black/50">Investor Name</Label>
                    <p className="text-[20px] font-[500]">{`${investor?.firstName || 'N/A'} ${investor?.lastName || ''}`}</p>
                </div>

                <div className="mb-8">
                    <Label className="text-black/50">Amount</Label>
                    <p className="text-[20px] font-[500]">{formartToNaira(amount)}</p>
                </div>

                <div className="mb-8">
                    <Label className="text-black/50">Plots</Label>
                    <p className="text-[20px] font-[500]">{'10'}</p>
                </div>

                <div className="mb-8">
                    <Label className="text-black/50">Payment method</Label>
                    <p className="text-[20px] font-[500]">{'Pay with card, Visa *8494'}</p>
                </div>

                <div className="mb-8">
                    <Label className="text-black/50">Districts</Label>
                    <p className="text-[20px] font-[500]">{subDistrict?.district || 'N/A'}</p>
                </div>

                <div className="mb-8">
                    <Label className="text-black/50">Payment Left</Label>
                    <p className="text-[20px] font-[500]">{'₦9,000,000,000'}</p>
                </div>

                <div className="mb-8">
                    <Label className="text-black/50">Land Use</Label>
                    <p className="text-[20px] font-[500]">{'Commercial Use'}</p>
                </div>

                <div className="mb-8 flex flex-col gap-2">
                    <Label className="text-black/50">Status</Label>
                    <StatusBar variant="success" />
                </div>

                <div className="mb-8">
                    <Label className="text-black/50">Preference</Label>
                    <p className="text-[20px] font-[500]">{'Urban'}</p>
                </div>

                <div className="mb-8">
                    <Label className="text-black/50">Payment status</Label>
                    <p className="text-[20px] font-[500]">{<StatusBar variant={'recieved'} />}</p>
                </div>

                <div className="mb-8">
                    <Label className="text-black/50">Density</Label>
                    <p className="text-[20px] font-[500]">{'High Density Property'}</p>
                </div>

                <div className="mb-8">
                    <Label className="text-black/50">Date</Label>
                    <p className="text-[20px] font-[500]">{formatDateTime(createdAt as string)}</p>
                </div>

                <div className="mb-8">
                    <Label className="text-black/50">Square metre</Label>
                    <p className="text-[20px] font-[500]">{'625sqm'}</p>
                </div>
            </div>
        </div>
    );
}
