'use client';

import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogTrigger,
    buttonVariants,
    Input
} from '@packages/ui';
import { Table } from '@tanstack/react-table';
import { X } from 'lucide-react';
import { Dispatch, SetStateAction, useState } from 'react';
import { instance } from '@llh/queries/base';
import { useAppSelector } from '@llh/redux/store';
import { actionKeys, findAction, ModuleKeys } from '@llh/utils/permissions';
import CustomDateRangePicker from '@llh/components/general/dateRangePicker';
import { LLHSelect } from '@packages/ui/select-new';
import { cn } from '@packages/utils';
import Image from 'next/image';

interface DataTableToolbarProps<TData> {
    table: Table<TData>;
    onAddInvestorClick?: () => void;
    setSearch: Dispatch<SetStateAction<string>>;
    setFilter?: Dispatch<SetStateAction<Record<string, any>>>;
    filter?: Record<string, any>;
    onFilter?: () => void;
}

export function InvestorTableToolbar<TData>({ setSearch, onFilter, setFilter, filter }: DataTableToolbarProps<TData>) {
    const [isOpen, setOpen] = useState(false);
    const [subSearch, setSubSearch] = useState('');
    const permissionData = useAppSelector((state) => state.permission);
    const canCreateInvestor = findAction(ModuleKeys.investor, actionKeys.canCreate, permissionData);
    const canViewInvestor = findAction(ModuleKeys.investor, actionKeys.canView, permissionData);

    const onReset = () => {
        if (setFilter) setFilter({});
    };

    const downloadCSV = async () => {
        try {
            console.log({ subSearch });
            const response = await instance().get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/investors/download`, {
                responseType: 'blob',
                params: { ...(subSearch && { search: subSearch }) }
            });

            // Create a download link dynamically
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'investors.csv'); // filename
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error('Error downloading CSV:', error);
        }
    };

    return (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col items-stretch flex-1 gap-2 sm:flex-row sm:items-center">
                <Input
                    id="search"
                    label="Search"
                    placeholder="Search investor..."
                    onChange={(event) => {
                        setSearch(event.target.value);
                        setSubSearch(event.target.value);
                    }}
                    className="h-11 w-full sm:w-[150px] lg:w-[250px]"
                    aria-label="Search users by name, email, or other attributes"
                />
            </div>
            <div className="flex gap-4 flex-wrap">
                <div
                    className="flex items-center w-full gap-2 h-[48px] sm:w-auto"
                    role="group"
                    aria-label="Filter controls"
                >
                    <AlertDialog>
                        <AlertDialogTrigger>
                            <div className="w-[117px] cursor-pointer h-[48px] flex items-center border-[1px] border-[#D5D7DA] rounded-[8px] justify-center">
                                <Image src="/images/Filters-lines.svg" alt="bar" width={15} height={15} />
                                <p className="text-[#414651] text-[14px]">Filter</p>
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
                                        <p className="text-[#008080] text-[16px] cursor-pointer" onClick={onReset}>
                                            Reset
                                        </p>
                                    </AlertDialogCancel>
                                </div>

                                <div className="flex flex-col gap-7 w-full px-10 mt-10">
                                    <CustomDateRangePicker
                                        className="text-[#212934] text-[16px] font-medium"
                                        onChange={(e) => setFilter && setFilter(e)}
                                        showLabel
                                        label="Date Added"
                                        defaultEndDate={filter?.endDate ? filter.endDate : null}
                                        defaultStartDate={filter?.startDate ? filter.startDate : null}
                                    />
                                    <LLHSelect
                                        label="Status"
                                        placeholder="Status"
                                        options={[
                                            { label: 'Verified', value: 'true' },
                                            { label: 'Not Verified', value: 'false' }
                                        ]}
                                        value={filter?.verified}
                                        onChange={(val) =>
                                            setFilter && setFilter((prev) => ({ ...prev, verified: val.target.value }))
                                        }
                                    />

                                    <LLHSelect
                                        label="Payment Status"
                                        placeholder="Payment Status"
                                        options={[
                                            { label: 'Paid Fully', value: 'paid fully' },
                                            { label: 'Paid Part', value: 'paid part' },
                                            { label: 'Default', value: 'default' },
                                            { label: 'N/A', value: 'N/A' }
                                        ]}
                                        value={filter?.status}
                                        onChange={(val) =>
                                            setFilter && setFilter((prev) => ({ ...prev, status: val.target.value }))
                                        }
                                    />

                                    <LLHSelect
                                        label="Offer Status"
                                        placeholder="Offer Status"
                                        options={[
                                            { label: 'Request', value: 'request' },
                                            { label: 'Accepted', value: 'accepted' },
                                            { label: 'Declined', value: 'declined' },
                                            { label: 'Renegotiate', value: 'renegotiate' },
                                            { label: 'Approval', value: 'approval' },
                                            { label: 'Approved', value: 'approved' },
                                            { label: 'Expired', value: 'expired' },
                                            { label: 'N/A', value: 'N/A' }
                                        ]}
                                        value={filter?.offerStatus}
                                        onChange={(val) =>
                                            setFilter &&
                                            setFilter((prev) => ({ ...prev, offerStatus: val.target.value }))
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
                            </AlertDialogHeader>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>

                {canViewInvestor && (
                    <div className="relative group">
                        <button
                            onClick={downloadCSV}
                            className="h-10 sm:h-[48px] sm:w-[136px] w-[135px] bg-[#ffffff] cursor-pointer transition-all text-black text-[14px] sm:text-[18px] font-medium rounded-[8px] flex items-center justify-center border-[rgba(0,128,128,1)] border-[1px]"
                        >
                            <span>Export</span>
                        </button>
                    </div>
                )}
                {canCreateInvestor && (
                    <div className="relative group">
                        <button
                            onClick={() => setOpen(!isOpen)}
                            className="h-10 sm:h-[48px] sm:w-[172px] w-[135px] bg-[rgba(0,128,128,1)] cursor-pointer transition-all text-white text-[14px] sm:text-[18px] font-medium   rounded-[8px] flex items-center justify-center"
                        >
                            <span>Add Investor</span>
                        </button>
                        {isOpen && (
                            <div className=" absolute z-30 top-13 left-0 bg-white w-[180px] border-1 rounded-[8px] h-[110px] p-4 flex flex-col gap-3 shadow-dropdown">
                                <div
                                    onClick={() => (window.location.href = '/investor/create?type=individual')}
                                    className="text-[16px] font-semibold font-openSans text-[rgba(65,70,81,1)] px-2 py-1 rounded-[8px] border-[rgba(0,128,128,1)] cursor-pointer hover:ring-1 active:scale-90 transition-all"
                                >
                                    Add Individual
                                </div>
                                <div
                                    onClick={() => (window.location.href = '/investor/create?type=corporate')}
                                    className="text-[16px] font-semibold font-openSans text-[rgba(65,70,81,1)] px-2 py-1 rounded-[8px] border-[rgba(0,128,128,1)] cursor-pointer hover:ring-1 active:scale-90 transition-all"
                                >
                                    Add Corporate
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
