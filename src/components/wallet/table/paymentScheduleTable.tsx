import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from '@packages/table';
import { formatDateTime } from '@packages/utils/dateFormater';
import { formartToNaira } from '@llh/utils';
import { NoTableData } from '@llh/components/general/noDataTablestate';
import { IPayment } from '@llh/types/types';

type Props = {
    data: IPayment[];
};

export default function PaymentScheduleTable({ data }: Props) {
    return (
        <div className="w-full overflow-x-auto">
            <Table className="min-w-[720px] md:min-w-full">
                <TableCaption></TableCaption>
                <TableHeader>
                    <TableRow className="bg-[rgba(248,255,255,1)] *:leading-7">
                        <TableHead className="whitespace-nowrap">Due Date</TableHead>
                        <TableHead className="whitespace-nowrap">Investor Name</TableHead>
                        <TableHead className="whitespace-nowrap">Offer No.</TableHead>
                        <TableHead className="whitespace-nowrap">Property Value</TableHead>
                        <TableHead className="whitespace-nowrap">Payment Made</TableHead>
                        <TableHead className="whitespace-nowrap">Outstanding Balance</TableHead>
                        <TableHead className="whitespace-nowrap">Payment Due</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.length === 0 ? (
                        <NoTableData />
                    ) : (
                        data?.map((transaction) => {
                            const paymentTerms = transaction?.paymentTerms;
                            const currentPayment = paymentTerms?.length
                                ? paymentTerms?.find((term) => !term.isPaid)
                                : (paymentTerms as any);
                            const paymentDueAmount =
                                Number(transaction.totalPurchasePrice || 0) *
                                Number(currentPayment?.percentage || 0);
                            const outstandingBalance = Math.max(
                                Number(transaction.totalPurchasePrice || 0) - Number(transaction.amountPaid || 0),
                                0
                            );
                            const dueDate = currentPayment?.dueDate;

                            return (
                                <TableRow key={transaction.id} className="*:py-3 text-sm md:text-base">
                                    <TableCell className="whitespace-nowrap">
                                        {formatDateTime(dueDate)}
                                    </TableCell>
                                    <TableCell className="whitespace-nowrap">
                                        {transaction?.firstName} {transaction?.lastName}
                                    </TableCell>
                                    <TableCell className="whitespace-nowrap">
                                        {transaction?.offerNumber || transaction?.landSerialNo || '—'}
                                    </TableCell>
                                    <TableCell className="whitespace-nowrap">
                                        {formartToNaira(transaction?.totalPurchasePrice || 0)}
                                    </TableCell>
                                    <TableCell className="whitespace-nowrap">
                                        {formartToNaira(transaction?.amountPaid || 0)}
                                    </TableCell>
                                    <TableCell className="whitespace-nowrap">
                                        {formartToNaira(outstandingBalance)}
                                    </TableCell>
                                    <TableCell className="whitespace-nowrap">
                                        {formartToNaira(paymentDueAmount)}
                                    </TableCell>
                                </TableRow>
                            );
                        })
                    )}
                </TableBody>
            </Table>
        </div>
    );
}
