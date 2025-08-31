import { TableCell, TableRow } from '@packages/ui';

export const NoTableData = () => {
    return (
        <TableRow>
            <TableCell colSpan={30}>
                <div className='flex justify-center py-3'>
                    No Data
                </div>
            </TableCell>
        </TableRow>
    );
};
