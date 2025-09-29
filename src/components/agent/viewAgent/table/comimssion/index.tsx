import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@packages/table';
import { NoTableData } from '@llh/components/general/noDataTablestate';
import { TransactionNameSpace } from '@llh/_shared/namespace/transaction';
import { formartToNaira } from '@llh/utils';

interface CommissionTableProps {
    data?: TransactionNameSpace.TransactionResponse[];
}

export default function CommissionTable({ data }: CommissionTableProps) {
    const formatNaira = (amount: number) => formartToNaira(Number(amount || 0));

    return (
        <>
            <Table>
                <TableCaption></TableCaption>
                <TableHeader>
                    <TableRow className="bg-[rgba(248,255,255,1)]  *:leading-7">
                        <TableHead>Transaction ID</TableHead>
                        <TableHead>Investor Name</TableHead>
                        <TableHead>Commission (5%)</TableHead>
                        <TableHead>Payment Status</TableHead>
                        <TableHead>Transaction Status</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>District</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {!data || data.length === 0 ? (
                        <NoTableData />
                    ) : (
                        data?.map((trx) => {
                            const amount = Number(trx?.amount) || 0;
                            const commission = amount * 0.05; // 5%
                            return (
                                <TableRow key={trx?.id} className="*:py-3">
                                    <TableCell>{trx?.trxId}</TableCell>
                                    <TableCell>
                                        {trx?.investor?.firstName} {trx?.investor?.lastName}
                                    </TableCell>
                                    <TableCell>{formatNaira(commission)}</TableCell>
                                    <TableCell>{trx?.paymentStatus}</TableCell>
                                    <TableCell>{trx?.trxStatus}</TableCell>
                                    <TableCell>{trx?.createdAt ? trx.createdAt.toLocaleString() : 'N/A'}</TableCell>
                                    <TableCell>{trx?.subDistrict?.district || 'N/A'}</TableCell>
                                </TableRow>
                            );
                        })
                    )}
                </TableBody>
            </Table>
        </>
    );
}
