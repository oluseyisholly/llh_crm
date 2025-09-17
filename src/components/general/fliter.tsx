'use client';

import Image from 'next/image';
import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogTrigger,
    buttonVariants,
    Input
} from '@packages/ui';
import { X } from 'lucide-react';
import CustomDateRangePicker from './dateRangePicker';
import { LLHSelect } from '@packages/ui/select-new';
import { Dispatch, SetStateAction } from 'react';
import { cn } from '@packages/utils';

interface FilterProps {
    setFilter?: Dispatch<SetStateAction<Record<string, any>>>;
    filter?: Record<string, any>;
    onFilter?: () => void;
}

export default function Filter({ setFilter, filter, onFilter }: FilterProps) {
    return (
        <div className="relative inline-block w-full">
            <AlertDialog>
                <AlertDialogTrigger>
                    <div className="flex items-center text-center border h-[48px] rounded-[8px] py-[6px] w-full px-4 gap-2 hover:bg-gray-100 transition-all cursor-pointer shadow-sm">
                        <Image src="/images/Filters-lines.svg" alt="bar" width={15} height={15} />
                        <p className="hidden sm:block text-[14px]">Filters</p>
                    </div>
                </AlertDialogTrigger>

                <AlertDialogContent className="rounded-[2px]">
                    <AlertDialogHeader className="items-center border-red-700 ">
                        <div className="flex justify-between border-b-[1px] w-full">
                            <AlertDialogCancel onClick={() => {}} button={false}>
                                <X />
                            </AlertDialogCancel>
                            <p className="font-black text-[24px]">Filter by</p>
                            <AlertDialogCancel button={false} onClick={() => {}} className="">
                                <p
                                    className="text-[#008080] text-[16px] cursor-pointer"
                                    onClick={() => setFilter && setFilter({})}
                                >
                                    Reset
                                </p>
                            </AlertDialogCancel>
                        </div>
                    </AlertDialogHeader>

                    <div className="flex flex-col gap-7 w-full px-10 mt-10 overflow-scroll h-[500px]">
                            <CustomDateRangePicker
                                className="text-[#212934] text-[16px] font-medium"
                                onChange={(e) => setFilter && setFilter(e)}
                                showLabel
                                label="Date Range"
                                defaultEndDate={filter?.endDate ? filter.endDate : null}
                                defaultStartDate={filter?.startDate ? filter.startDate : null}
                            />
                            <Input
                                label="Amount"
                                placeholder="Amount"
                                value={filter?.amount}
                                onChange={(val) =>
                                    setFilter && setFilter((prev) => ({ ...prev, amount: val.target.value }))
                                }
                            />

                            <LLHSelect
                                label="Status"
                                placeholder="Status"
                                options={[
                                    { label: 'Pending', value: 'pending' },
                                    { label: 'Recieved', value: 'received' },
                                    { label: 'Failed', value: 'failed' }
                                ]}
                                value={filter?.status}
                                onChange={(val) =>
                                    setFilter && setFilter((prev) => ({ ...prev, trxStatus: val.target.value }))
                                }
                            />

                            <LLHSelect
                                label="Phase"
                                placeholder="Phase"
                                options={[{ label: 'Phase 1', value: 'phase 1' }]}
                                value={filter?.offerStatus}
                                onChange={(val) =>
                                    setFilter && setFilter((prev) => ({ ...prev, phase: val.target.value }))
                                }
                            />

                            <LLHSelect
                                label="District"
                                placeholder="District"
                                options={[{ label: 'Town Greens', value: 'Town Greens' }]}
                                value={filter?.offerStatus}
                                onChange={(val) =>
                                    setFilter && setFilter((prev) => ({ ...prev, district: val.target.value }))
                                }
                            />

                            <LLHSelect
                                label="Land Use"
                                placeholder="Land Use"
                                options={[{ label: 'Town Greens', value: 'Town Greens' }]}
                                value={filter?.offerStatus}
                                onChange={(val) =>
                                    setFilter && setFilter((prev) => ({ ...prev, landUse: val.target.value }))
                                }
                            />

                            <LLHSelect
                                label="Density"
                                placeholder="Density"
                                options={[{ label: 'Town Greens', value: 'Town Greens' }]}
                                value={filter?.offerStatus}
                                onChange={(val) =>
                                    setFilter && setFilter((prev) => ({ ...prev, density: val.target.value }))
                                }
                            />

                            <LLHSelect
                                label="Preference"
                                placeholder="Preference"
                                options={[{ label: 'Town Greens', value: 'Town Greens' }]}
                                value={filter?.offerStatus}
                                onChange={(val) =>
                                    setFilter && setFilter((prev) => ({ ...prev, preference: val.target.value }))
                                }
                            />
                            <div className="w-full">
                                <AlertDialogCancel
                                    className={cn(buttonVariants(), 'bg-[#008080] h-12 w-full')}
                                    onClick={onFilter}
                                >
                                    Apply Filter
                                </AlertDialogCancel>
                            </div>
                        </div>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
