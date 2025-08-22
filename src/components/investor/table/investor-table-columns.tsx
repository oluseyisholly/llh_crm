import { DataTableColumnHeader } from '@llh/components/_shared';
import { Dict } from '@packages/types';
import { Badge } from '@packages/ui';
import { ColumnDef } from '@tanstack/react-table';
import moment from 'moment';

export const investorTableColumns = (
    onDelete?: (investor) => void,
    onEdit?: (investor) => void,
    onViewDetails?: (investor) => void
): ColumnDef<Dict>[] => [
    {
        accessorKey: 'investorName',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Investor name" />,
        enableSorting: true,
        cell: ({ row }) => {
            const investor = row.original;
            return (
                <button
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
                    {row.getValue('investorName')}
                </button>
            );
        },
        filterFn: (row, columnId, filterValue) =>
            String(row.getValue(columnId)).toLowerCase().includes(filterValue.toLowerCase())
    },
    {
        accessorKey: 'email',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Email address" />,
        enableSorting: true,
        filterFn: (row, columnId, filterValue) =>
            String(row.getValue(columnId)).toLowerCase().includes(filterValue.toLowerCase())
    },
    {
        accessorKey: 'phoneNumber',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Phone number" />,
        enableSorting: true
    },
    {
        accessorKey: 'createdAt',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Date Added" />,
        enableSorting: true,
        cell: ({ row }) => <div>{moment(row.getValue('createdAt')).format('LLL')}</div>
    },
    {
        accessorKey: 'agentName',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Agent" />,
        enableSorting: true,
        cell: ({ row }) => <div>{row.getValue('agentName')}</div>
    },
    {
        accessorKey: 'paymentStatus',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Status" />,
        enableSorting: true,
        cell: ({ row }) => {
            return (
                <div className="flex rounded-[50px] gap-1 px-2  py-[2px] justify-between items-center bg-[rgba(201,216,255,1)]">
                    <div className="w-[5px] h-[5px] rounded-full bg-[rgba(73,95,153,1)]"></div>
                    <div className="text-[rgba(73,95,153,1)] text-[10px] leading-[20px]">
                        {row.getValue('paymentStatus')}
                    </div>
                </div>
            );
        }
    }
];
