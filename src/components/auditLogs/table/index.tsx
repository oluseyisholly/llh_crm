import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@packages/table';
import { Badge } from '@packages/ui';
import { formatDate, formatDateTime } from '@packages/utils/dateFormater';
import { AuditLogsTableProps } from './types';

export default function AuditLogsTable({ data }: AuditLogsTableProps) {
    return (
        <>
            <Table>
                <TableCaption></TableCaption>
                <TableHeader>
                    <TableRow className="bg-[rgba(248,255,255,1)]  *:leading-7">
                        <TableHead className="">Date and time</TableHead>
                        <TableHead>Employee</TableHead>
                        <TableHead>Email Address</TableHead>
                        <TableHead className="">Activities</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data?.map((audit) => (
                        <TableRow
                            // onClick={() => {
                            //     router.push('/wallet/wallet2');
                            // }}
                            key={audit.id}
                            className=" *:py-3 cursor-pointer"
                        >
                            <TableCell>{formatDateTime(audit?.createdAt as string)} </TableCell>

                            <TableCell>
                                {' '}
                                {audit?.admin?.firstName ? `${audit?.admin?.firstName} ${audit?.admin?.lastName}` : 'N/A'}
                            </TableCell>
                            <TableCell> {audit?.admin?.email ? `${audit?.admin?.email}` : 'N/A'}</TableCell>

                            <TableCell className="font-medium">{audit.activity}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </>
    );
}
