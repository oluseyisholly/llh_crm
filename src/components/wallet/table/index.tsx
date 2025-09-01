import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@packages/table';
import { Badge } from '@packages/ui';
import { formatDate, formatDateTime } from '@packages/utils/dateFormater';
import { TransactionTableProps } from './types';
import { formartToNaira } from '@llh/utils';
import { useRouter } from 'next/navigation';
import StatusBar from '@packages/statusBar';
import { useAppDispatch } from '@llh/redux/store';
import { setTransactionDetails } from '@llh/redux/slices/transaction';
import { TransactionNameSpace } from '@llh/_shared/namespace/transaction';
import { NoTableData } from '@llh/components/general/noDataTablestate';

export default function transactionLogsTable({ data }: TransactionTableProps) {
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
                        <TableHead className="">Date</TableHead>
                        <TableHead className="">Transaction ID</TableHead>
                        <TableHead className="">Investor Name</TableHead>

                        <TableHead>Account Nummber</TableHead>
                        <TableHead>Districts</TableHead>
                        <TableHead className="">Amount</TableHead>
                        <TableHead className="">Status</TableHead>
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

                                <TableCell>{transaction?.subDistrict?.district}</TableCell>
                                <TableCell>{formartToNaira(transaction.amount)}</TableCell>
                                <TableCell>{<StatusBar variant={'recieved'} />}</TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        </>
    );
}
