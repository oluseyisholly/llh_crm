import { DataTableColumnHeader } from '@llh/components/_shared';
import { Dict } from '@packages/types';
import { Badge } from '@packages/ui';
import { ColumnDef } from '@tanstack/react-table';
import moment from 'moment';

export const TransactionTableColumns = (
    onDelete?: (transaction) => void,
    onEdit?: (transaction) => void,
    onViewDetails?: (transaction) => void
): ColumnDef<Dict>[] => [
    {
        accessorKey: 'trxId',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Transaction ID" />,
        enableSorting: true,
        cell: ({ row }) => {
            const transaction = row.original;
            return (
                <button
                    className="capitalize rounded-sm text-primary hover:text-primary/80 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    onClick={() => onViewDetails?.(transaction)}
                    tabIndex={0}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onViewDetails?.(transaction);
                        }
                    }}
                    aria-label={`View details for ${row.getValue('trxId')}`}
                >
                    {row.getValue('trxId')}
                </button>
            );
        },
        filterFn: (row, columnId, filterValue) =>
            String(row.getValue(columnId)).toLowerCase().includes(filterValue.toLowerCase())
    },
    {
        accessorKey: 'investorName',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Investor name" />,
        enableSorting: true,
        filterFn: (row, columnId, filterValue) =>
            String(row.getValue(columnId)).toLowerCase().includes(filterValue.toLowerCase())
    },
    {
        accessorKey: 'district',
        header: ({ column }) => <DataTableColumnHeader column={column} title="District" />,
        enableSorting: true
    },
    {
        accessorKey: 'amount',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Amount" />,
        enableSorting: true,
        cell: ({ row }) => <div>{moment(row.getValue('amount')).format('LLL')}</div>
    },
    {
        accessorKey: 'plotSize',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Plots" />,
        enableSorting: true,
        cell: ({ row }) => <div>{row.getValue('plotSize')}</div>
    },
    {
        accessorKey: 'status',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Status" />,
        enableSorting: true,
        cell: ({ row }) => {
            return (
                <div className="flex rounded-[50px] gap-1 px-2  py-[2px] justify-between items-center bg-[rgba(201,216,255,1)]">
                    <div className="w-[5px] h-[5px] rounded-full bg-[rgba(73,95,153,1)]"></div>
                    <div className="text-[rgba(73,95,153,1)] text-[10px] leading-[20px]">{row.getValue('status')}</div>
                </div>
            );
            //     const status = row.getValue('status');
            //     if (status === 'partial') {
            //         return (
            //             <Badge className="w-[80px] h-[25px] flex items-center justify-center bg-[rgba(201,216,255,1))] text-[rgba(73,95,153,1)] rounded-full">
            //                 <div className="w-2 h-2 rounded-full bg-[rgba(73,95,153,1)]"></div>
            //                 <p>{row.getValue('status')}</p>
            //             </Badge>
            //         );
            //     } else if (status === 'paid') {
            //         return (
            //             <Badge className="w-[80px] h-[25px] flex items-center justify-center bg-[rgba(228,243,225,1)] text-[rgba(70,137,57,1)] rounded-full">
            //                 <div className="w-2 h-2 rounded-full bg-[rgba(70,137,57,1)]"></div>
            //                 <p>{row.getValue('status')}</p>
            //             </Badge>
            //         );
            //     } else {
            //         return (
            //             <Badge className="w-[80px] h-[25px] flex items-center justify-center bg-[rgba(255,240,219,1)] text-[rgba(153,90,6,1)] rounded-full">
            //                 <div className="w-2 h-2 rounded-full bg-[rgba(153,90,6,1)]"></div>
            //                 <p>{row.getValue('status')}</p>
            //             </Badge>
            //         );
            //     }
        }
    },
    {
        accessorKey: 'createdAt',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Date Added" />,
        enableSorting: true,
        cell: ({ row }) => <div>{moment(row.getValue('createdAt')).format('LLL')}</div>
    }
];
