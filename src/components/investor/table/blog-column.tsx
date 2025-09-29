import { DataTableColumnHeader } from '@llh/components/_shared';
import { Dict } from '@packages/types';
import { ColumnDef } from '@tanstack/react-table';

export const blogTableColumns = (): ColumnDef<Dict>[] => [
    {
        accessorKey: 'createdAt',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Date Added" />,
        enableSorting: false,
        cell: ({ row }) => {
            return (
                <div className="capitalize rounded-sm text-primary hover:text-primary/80 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                    <div className="flex items-center gap-2">
                        <p className="flex-1 break-words">{new Date(row.getValue('createdAt')).toLocaleDateString()} {new Date(row.getValue('createdAt')).toLocaleTimeString()}</p>
                    </div>
                </div>
            );
        }
    },
    {
        accessorKey: 'title',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Title" />,
        enableSorting: false
    },
    {
        accessorKey: 'status',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Status" />,
        enableSorting: false,
        cell: ({ row }) => {
            return (
                <div className="capitalize rounded-sm text-primary hover:text-primary/80 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                    <div className="flex items-center gap-2">
                        <p className="flex-1 break-words capitalize">{row.getValue('status')}</p>
                    </div>
                </div>
            );
        }
    },
    {
        accessorKey: 'id',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Action" />,
        enableSorting: false,
        cell: ({ row }) => {
            return (
                <div className='flex gap-5'>
                    <div className='p-3 bg-Green_primary-300 text-white rounded-lg'>Preview</div>
                    <div 
                    onClick={() => window.location.href = `/blogs/create?id=${row.getValue('id')}`}
                    className='p-3 bg-Grey_600 text-white rounded-lg'>Edit</div>
                </div>
            );
        }
    }
];
