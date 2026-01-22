import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@packages/table';
import { formatDateTime } from '@packages/utils/dateFormater';
import { TransactionTableProps } from './types';
import { formartToNaira } from '@llh/utils';
import { useRouter } from 'next/navigation';
import StatusBar from '@packages/statusBar';
import { useAppDispatch } from '@llh/redux/store';
import { setTransactionDetails } from '@llh/redux/slices/transaction';
import { TransactionNameSpace } from '@llh/_shared/namespace/transaction';
import { NoTableData } from '@llh/components/general/noDataTablestate';

export default function TransactionLogsTable({ data }: TransactionTableProps) {
    const router = useRouter();
    const dispatch = useAppDispatch();

    const handleClick = (transaction: TransactionNameSpace.TransactionTypes) => {
        console.log('Clicked transaction:', transaction);
        dispatch(setTransactionDetails(transaction));
        router.push('/wallet/view-transaction');
    };

    return (
        <>
            <Table>
                <TableCaption></TableCaption>
                <TableHeader>
                    <TableRow className="bg-[rgba(248,255,255,1)]  *:leading-7">
                        <TableHead className="font-bold">Date</TableHead>
                        <TableHead className="font-bold">Transaction ID</TableHead>
                        <TableHead className="font-bold">Investor Name</TableHead>

                        <TableHead className="font-bold">Account Nummber</TableHead>
                        <TableHead className="font-bold">Bank</TableHead>
                        <TableHead className="font-bold">Amount</TableHead>
                        <TableHead className="font-bold">Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.length === 0 ? (
                        <NoTableData />
                    ) : (
                        data?.map((transaction) => (
                            <TableRow
                                onClick={() => handleClick(transaction)}
                                key={transaction.id}
                                className=" *:py-3 cursor-pointer"
                            >
                                <TableCell>{formatDateTime(transaction?.createdAt as string)} </TableCell>
                                <TableCell>{transaction?.trxId} </TableCell>
                                <TableCell>
                                    {`${transaction?.investor?.firstName} ${transaction?.investor?.lastName}`}
                                </TableCell>
                                <TableCell>{(transaction?.meta as any)?.accountNumber || 'NA'}</TableCell>

                                <TableCell>{transaction?.meta?.bank || transaction?.meta?.bankName || 'Wema'}</TableCell>
                                <TableCell>{formartToNaira(transaction.amount)}</TableCell>
                                <TableCell>{<StatusBar variant={transaction.trxStatus} />}</TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        </>
    );
}
