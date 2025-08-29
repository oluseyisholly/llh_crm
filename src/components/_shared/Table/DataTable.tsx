import { Table } from '@packages/table';
import { TableBody, TableCell, TableHead, TableHeader, TableRow } from '@packages/ui';
import { flexRender, Table as TableType } from '@tanstack/react-table';

interface DataTableProps<TData> {
    table: TableType<TData>;
    onClick?: (investor) => void;
}

export function DataTable<TData>({ table, onClick }: DataTableProps<TData>) {
    return (
        <div
            className="bg-white border rounded-md shadow-sm"
            role="region"
            aria-label="Data table"
            data-prevent-focus="true"
        >
            <Table role="table" aria-label="Data table" data-prevent-focus="true">
                <TableHeader>
                    {table.getHeaderGroups().map((headerGroup) => (
                        <TableRow key={headerGroup.id}>
                            {headerGroup.headers.map((header) => {
                                return (
                                    <TableHead key={header.id} className="">
                                        {flexRender(header.column.columnDef.header, header.getContext())}
                                    </TableHead>
                                );
                            })}
                        </TableRow>
                    ))}
                </TableHeader>
                <TableBody>
                    {table.getRowModel().rows?.length ? (
                        table.getRowModel().rows.map((row) => (
                            <TableRow key={row.id} className="cursor-pointer" onClick={() => onClick?.(row.original)}>
                                {row.getVisibleCells().map((cell) => (
                                    <TableCell key={cell.id} className="text-base cursor-pointer text-muted-foreground">
                                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell
                                colSpan={table.getAllColumns().length}
                                className="text-left"
                                role="cell"
                                aria-live="polite"
                            >
                                No Result Found.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
    );
}
