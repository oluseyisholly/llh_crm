import { DataTableColumnHeader } from '@llh/components/_shared';
import { IBlog } from '@llh/types/types';
import { Dict } from '@packages/types';
import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
    buttonVariants
} from '@packages/ui';
import { cn } from '@packages/utils';
import { ColumnDef } from '@tanstack/react-table';
import { UseMutationResult } from 'react-query';

export const blogTableColumns = (
    mutation: UseMutationResult<any, Error, Partial<IBlog>, unknown>
): ColumnDef<Dict>[] => [
    {
        accessorKey: 'createdAt',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Date Added" />,
        enableSorting: false,
        cell: ({ row }) => {
            return (
                <div className="capitalize rounded-sm text-primary hover:text-primary/80 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                    <div className="flex items-center gap-2">
                        <p className="flex-1 break-words">
                            {new Date(row.getValue('createdAt')).toLocaleDateString()}{' '}
                            {new Date(row.getValue('createdAt')).toLocaleTimeString()}
                        </p>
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
                <div className="flex gap-5">
                    <div
                        onClick={() => (window.location.href = `/blogs/create?id=${row.getValue('id')}`)}
                        className="p-3 bg-Grey_600 text-white rounded-lg w-[85px] text-center"
                    >
                        Edit
                    </div>
                    <AlertDialog>
                        <AlertDialogTrigger className="bg-white text-Red_primary border-2 hover:bg-Red_primary hover:text-white cursor-pointer border-Red_primary w-[80px] h-[40px] rounded-[8px]">
                            Delete
                        </AlertDialogTrigger>

                        <AlertDialogContent className="px-10 rounded-[2px]">
                            <AlertDialogHeader className="items-center border-red-700 ">
                                <AlertDialogTitle className="text-center text-3xl w-[300px]">
                                    Are you sure you want to delete this post?
                                </AlertDialogTitle>
                                <AlertDialogDescription className="text-lg text-center">
                                    You can’t undo this action.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter className="flex justify-center items-center">
                                <div
                                    onClick={() => mutation.mutate({ id: row.getValue('id') })}
                                    className={cn(buttonVariants(), 'bg-Red_primary h-12 w-[150px]')}
                                >
                                    Delete
                                </div>
                                <AlertDialogCancel onClick={() => {}} className="h-12 w-[150px]">
                                    <div>Cancel</div>
                                </AlertDialogCancel>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>
            );
        }
    }
];
