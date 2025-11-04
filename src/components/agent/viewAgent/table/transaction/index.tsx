import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@packages/table';
import { NoTableData } from '@llh/components/general/noDataTablestate';
import { TransactionNameSpace } from '@llh/_shared/namespace/transaction';
import { formartToNaira } from '@llh/utils';

interface TransactionTableProps {
    data?: TransactionNameSpace.TransactionResponse[];
}

export default function TransactionTable({ data }: TransactionTableProps) {
    return (
        <>
            <Table>
                <TableCaption></TableCaption>
                <TableHeader>
                    <TableRow className="bg-[rgba(248,255,255,1)]  *:leading-7">
                        <TableHead>Transaction ID</TableHead>
                        <TableHead>Investor Name</TableHead>
                        <TableHead>Sale Value</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Payment Status</TableHead>
                        <TableHead>Transaction Status</TableHead>
                        {/* <TableHead>Date</TableHead> */}
                        <TableHead>District</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {!data || data.length === 0 ? (
                        <NoTableData />
                    ) : (
                        data?.map((transaction) => (
                            <TableRow
                                // onClick={() => handleClick(transaction)}
                                key={transaction.id}
                                className="*:py-3 cursor-pointer"
                            >
                                <TableCell>{transaction.trxId}</TableCell>
                                <TableCell>{transaction.investor?.firstName} {transaction.investor?.lastName}</TableCell>
                                <TableCell>{transaction.meta?.saleValue ? formartToNaira(Number(transaction.meta?.saleValue)) : "N/A"}</TableCell>
                                <TableCell>{formartToNaira(Number(transaction.amount))}</TableCell>
                                <TableCell>{transaction.paymentStatus}</TableCell>
                                <TableCell>{transaction.trxStatus}</TableCell>
                                {/* <TableCell>{transaction.createdAt ? formatDateTime(transaction.createdAt) : 'N/A'}</TableCell> */}
                                <TableCell>{transaction.subDistrict?.district || 'N/A'}</TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        </>
    );
}
