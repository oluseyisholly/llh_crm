import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@packages/table';
import { NoTableData } from '@llh/components/general/noDataTablestate';
import { TransactionNameSpace } from '@llh/_shared/namespace/transaction';
import { useRouter } from 'next/navigation';
import { formatDateTime } from '@packages/utils/dateFormater';
import { formartToNaira } from '@llh/utils';

interface TransactionTableProps {
    data?: TransactionNameSpace.TransactionResponse[];
}

export default function TransactionTable({ data }: TransactionTableProps) {
    const router = useRouter();

    const handleClick = (transaction: TransactionNameSpace.TransactionResponse) => {
        console.log('Clicked transaction:', transaction);
        // Navigate to transaction details page if needed
        // router.push(`/transaction/${transaction.id}`);
    };

    return (
        <>
            <Table>
                <TableCaption></TableCaption>
                <TableHeader>
                    <TableRow className="bg-[rgba(248,255,255,1)]  *:leading-7">
                        <TableHead>Transaction ID</TableHead>
                        <TableHead>Investor Name</TableHead>
                        <TableHead>Amount</TableHead>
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
                        data?.map((transaction) => (
                            <TableRow
                                onClick={() => handleClick(transaction)}
                                key={transaction.id}
                                className="*:py-3 cursor-pointer"
                            >
                                <TableCell>{transaction.trxId}</TableCell>
                                <TableCell>{transaction.investor?.firstName} {transaction.investor?.lastName}</TableCell>
                                <TableCell>{formartToNaira(Number(transaction.amount))}</TableCell>
                                <TableCell>{transaction.paymentStatus}</TableCell>
                                <TableCell>{transaction.trxStatus}</TableCell>
                                <TableCell>{transaction.createdAt ? formatDateTime(transaction.createdAt) : 'N/A'}</TableCell>
                                <TableCell>{transaction.subDistrict?.district || 'N/A'}</TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        </>
    );
}
