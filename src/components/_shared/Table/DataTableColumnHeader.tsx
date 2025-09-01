import { Button } from '@packages/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from '@packages/ui';
import { cn } from '@packages/utils';
import { Column } from '@tanstack/react-table';
import { ArrowDown, ArrowUp, EyeOff } from 'lucide-react';

interface DataTableColumnHeaderProps<TData, TValue> extends React.HTMLAttributes<HTMLDivElement> {
    column: Column<TData, TValue>;
    title: string;
}

export function DataTableColumnHeader<TData, TValue>({
    column,
    title,
    className
}: DataTableColumnHeaderProps<TData, TValue>) {
    if (!column.getCanSort()) {
        return <div className={cn(`text-[12px] font-medium text-[#212934]`, className)}>{title}</div>;
    }

    const sortDirection = column.getIsSorted();
    const sortLabel =
        sortDirection === 'asc'
            ? `${title} sorted ascending`
            : sortDirection === 'desc'
            ? `${title} sorted descending `
            : `Sort ${title}`;

    return (
        <div className={cn('flex gap-2', className)}>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="data-[state=ope]:bg-accent -ml-3 h-8"
                        aria-label={sortLabel}
                        aria-describedby={`${title.toLowerCase()}-sort-description`}
                    >
                        <span className='text-left'>{title}</span>
                        {column.getIsSorted() === 'desc' ? (
                            <ArrowDown className="w-4 h-4 ml-2" aria-hidden="true" />
                        ) : (
                            <ArrowUp className="w-4 h-4 ml-2" />
                        )}
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" aria-label={`Sort and filter options for ${title}`}>
                    <DropdownMenuItem
                        onClick={() => column.toggleSorting(false)}
                        aria-label={`Sort ${title} in ascending order`}
                    >
                        <ArrowUp className="w-3 h-3 mr-2" aria-hidden="true" />
                        Asc
                    </DropdownMenuItem>
                    <DropdownMenuItem
                        onClick={() => column.toggleSorting(false)}
                        aria-label={`Sort ${title} in descending order`}
                    >
                        <ArrowUp className="w-3 h-3 mr-2" aria-hidden="true" />
                        Desc
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                        onClick={() => column.toggleVisibility(false)}
                        aria-label={`Hide ${title} column`}
                    >
                        <EyeOff className="w-3 h-3 mr-2" aria-hidden="true" />
                        Hide
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
            <span id={`${title.toLowerCase()}-sort-description`} className="sr-only">
                {sortDirection
                    ? `Currently sorted ${sortDirection === 'asc' ? 'ascending' : 'descending'}`
                    : 'Not sorted'}
            </span>
        </div>
    );
}
