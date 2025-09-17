import { DataTableColumnHeader } from '@llh/components/_shared';
import { Dict } from '@packages/types';
import { ColumnDef } from '@tanstack/react-table';
import Image from 'next/image';

export const investorTableColumns = (
    onDelete?: (investor) => void,
    onEdit?: (investor) => void,
    onViewDetails?: (investor) => void
): ColumnDef<Dict>[] => [
    {
        accessorKey: 'investorName',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Investor Name" />,
        enableSorting: false,
        cell: ({ row }) => {
            const investor = row.original;
            return (
                <div
                    className="capitalize rounded-sm text-primary hover:text-primary/80 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    onClick={() => onViewDetails?.(investor)}
                    tabIndex={0}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onViewDetails?.(investor);
                        }
                    }}
                    aria-label={`View details for ${row.getValue('investorName')}`}
                >
                    <div className="flex items-center gap-2">
                        <p className="flex-1 break-words">{row.getValue('investorName')}</p>
                        <Image
                            src={investor?.verified ? '/images/verified-tick.png' : '/images/unverified-tick.png'}
                            width={20}
                            height={20}
                            alt="Verification tick"
                            className="shrink-0"
                        />
                    </div>
                </div>
            );
        },
        filterFn: (row, columnId, filterValue) =>
            String(row.getValue(columnId)).toLowerCase().includes(filterValue.toLowerCase())
    },
    // {
    //     accessorKey: 'email',
    //     header: ({ column }) => <DataTableColumnHeader column={column} title="Email Address" />,
    //     enableSorting: false,
    //     filterFn: (row, columnId, filterValue) =>
    //         String(row.getValue(columnId)).toLowerCase().includes(filterValue.toLowerCase())
    // },
    {
        accessorKey: 'phoneNumber',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Phone Number" />,
        enableSorting: false
    },
    {
        accessorKey: 'accountType',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Type" />,
        enableSorting: false
    },
    {
        accessorKey: 'accountNumber',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Account Number" />,
        enableSorting: false,
        cell: ({ row }) => <div>{row.getValue('accountNumber')}</div>
    },
    {
        accessorKey: 'agentName',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Agent" />,
        enableSorting: false,
        cell: ({ row }) => <div>{row.getValue('agentName')}</div>
    },
    {
        accessorKey: 'offerStatus',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Offer Status" />,
        enableSorting: false,
        cell: ({ row }) => {
            return (
                <div
                    className={`flex rounded-[50px] gap-2 px-2  py-[2px] items-center ${
                        row.getValue('status') === 'NA'
                            ? 'bg-[#E1E7EC] w-[44px]'
                            : row.getValue('status') === 'default'
                            ? 'bg-[#FFF0DC] w-[59px] capitalize'
                            : row.getValue('status') === 'approved'
                            ? 'bg-[#CCE6E6] w-[72px]'
                            : row.getValue('status') === 'paid-part'
                            ? 'bg-[#C9D8FF] w-[68px]'
                            : ''
                    }`}
                >
                    <div
                        className={`w-[5px] h-[5px] rounded-full ${
                            row.getValue('status') === 'NA'
                                ? 'bg-[#525964]'
                                : row.getValue('status') === 'default'
                                ? 'bg-[#996C2F] capitalize'
                                : row.getValue('status') === 'paid-fully'
                                ? 'bg-[#006666]'
                                : row.getValue('status') === 'paid-part'
                                ? 'bg-[#495F99]'
                                : ''
                        }`}
                    ></div>
                    <div
                        className={`${
                            row.getValue('status') === 'NA'
                                ? 'text-[#525964]'
                                : row.getValue('status') === 'default'
                                ? 'text-[#996C2F] capitalize'
                                : row.getValue('status') === 'paid-fully'
                                ? 'text-[#006666]'
                                : row.getValue('status') === 'paid-part'
                                ? 'text-[#495F99]'
                                : ''
                        } text-[10px] leading-[20px]`}
                    >
                        {row.getValue('status')}
                    </div>
                </div>
            );
        }
    },
    {
        accessorKey: 'status',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Payment Status" />,
        enableSorting: false,
        cell: ({ row }) => {
            return (
                <div
                    className={`flex rounded-[50px] gap-2 px-2  py-[2px] items-center ${
                        row.getValue('status') === 'NA'
                            ? 'bg-[#E1E7EC] w-[44px]'
                            : row.getValue('status') === 'default'
                            ? 'bg-[#FFF0DC] w-[59px] capitalize'
                            : row.getValue('status') === 'paid-fully'
                            ? 'bg-[#CCE6E6] w-[72px]'
                            : row.getValue('status') === 'paid-part'
                            ? 'bg-[#C9D8FF] w-[68px]'
                            : ''
                    }`}
                >
                    <div
                        className={`w-[5px] h-[5px] rounded-full ${
                            row.getValue('status') === 'NA'
                                ? 'bg-[#525964]'
                                : row.getValue('status') === 'default'
                                ? 'bg-[#996C2F] capitalize'
                                : row.getValue('status') === 'paid-fully'
                                ? 'bg-[#006666]'
                                : row.getValue('status') === 'paid-part'
                                ? 'bg-[#495F99]'
                                : ''
                        }`}
                    ></div>
                    <div
                        className={`${
                            row.getValue('status') === 'NA'
                                ? 'text-[#525964]'
                                : row.getValue('status') === 'default'
                                ? 'text-[#996C2F] capitalize'
                                : row.getValue('status') === 'paid-fully'
                                ? 'text-[#006666]'
                                : row.getValue('status') === 'paid-part'
                                ? 'text-[#495F99]'
                                : ''
                        } text-[10px] leading-[20px]`}
                    >
                        {row.getValue('status')}
                    </div>
                </div>
            );
        }
    }
];
