import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@packages/table';
import {  formatDateTime } from '@packages/utils/dateFormater';
import { formartToNaira } from '@llh/utils';
import { NoTableData } from '@llh/components/general/noDataTablestate';
import { IPayment } from '@llh/types/types';

type Props = {
    data: IPayment[]
}

export default function PaymentScheduleTable({ data }: Props) {

    return (
        <>
            <Table>
                <TableCaption></TableCaption>
                <TableHeader>
                    <TableRow className="bg-[rgba(248,255,255,1)]  *:leading-7">
                        <TableHead className="">Investor Name</TableHead>
                        <TableHead className="">Property ID</TableHead>
                        <TableHead className="">Property Value</TableHead>

                        <TableHead>Payment Made</TableHead>
                        <TableHead>Payment Due</TableHead>
                        <TableHead className="">Next Due Amount</TableHead>
                        <TableHead className="">Next Due Date</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.length === 0 ? (
                        <NoTableData />
                    ) : (
                        data?.map((transaction) => {
                            const paymentTerms = transaction?.paymentTerms;
                            const currentPayment = paymentTerms?.length ? paymentTerms?.find(term => !term.isPaid) : paymentTerms as any
                            const amountDue = Number(transaction.totalPurchasePrice) * Number(currentPayment?.percentage || 0)
                            return(
                            <TableRow
                                key={transaction.id}
                                className=" *:py-3 cursor-pointer"
                            >
                                <TableCell>{transaction?.firstName} {transaction?.lastName} </TableCell>
                                <TableCell>{transaction?.landSerialNo} </TableCell>
                                <TableCell>
                                    {2000}
                                </TableCell>
                                <TableCell>{formartToNaira(transaction?.amountPaid || 0)}</TableCell>

                                <TableCell>{formartToNaira(amountDue|| 0)}</TableCell>
                                <TableCell>{formartToNaira(amountDue)}</TableCell>
                                <TableCell>{formatDateTime(currentPayment?.dueDate)}</TableCell>
                            </TableRow>
                        )})
                    )}
                </TableBody>
            </Table>
        </>
    );
}
