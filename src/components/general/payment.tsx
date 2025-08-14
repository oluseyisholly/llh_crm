import { Card, CardContent, CardHeader, CardTitle } from '../../../packages/card';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../../packages/table';

import { RadioGroup, RadioGroupItem } from '../../../packages/radio-group';

type paymentTerm = {
    id: string;
    deposit: string;
    amount: string;
    description: string;
};

const paymentTerms: paymentTerm[] = [
    {
        id: '0',
        deposit: '10%',
        amount: '₦100,000,000',
        description: 'Initial Deposit'
    },
    {
        id: '1',
        deposit: '10%',
        amount: '₦100,000,000',
        description: 'Initial Deposit'
    },
    {
        id: '2',
        deposit: '10%',
        amount: '₦100,000,000',
        description: 'Initial Deposit'
    },
    {
        id: '3',
        deposit: '10%',
        amount: '₦100,000,000',
        description: 'Initial Deposit'
    },
    {
        id: '4',
        deposit: '10%',
        amount: '₦100,000,000',
        description: 'Initial Deposit'
    },
    {
        id: '5',
        deposit: '10%',
        amount: '₦100,000,000',
        description: 'Initial Deposit'
    },
    {
        id: '6',
        deposit: '10%',
        amount: '₦100,000,000',
        description: 'Initial Deposit'
    }
];

export default function Payment() {
    return (
        <div>
            <div className="grid gap-10 sm:gap-20 grid-cols-1 sm:grid-cols-[repeat(2,1fr)]  mt-14 px-6 mb-16  w-full">
                <div>
                    <p className="text-[16px] leading-5 font-semibold ">Total Amount Paid</p>
                    <p className="text-[32px] leading-16 font-semibold align-middle ">₦100,200,000</p>
                </div>
                <div>
                    <p className="text-[16px] leading-5 font-semibold">Outstanding Payments</p>
                    <p className="text-[32px] leading-16 font-semibold align-middle">₦200,000,000</p>
                </div>
            </div>
            {/* table */}
            <Card>
                <CardHeader>
                    <CardTitle className="font-semibold text-[24px]  p-0">Payment Terms</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-[rgba(248,255,255,1)] *:text-[14px] *:leading-7">
                                <TableHead className=""></TableHead>
                                <TableHead className="">Deposit %</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead className="text-left">Description</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {paymentTerms.map((pay) => (
                                <TableRow key={pay.id} className="*:text-[14px] leading-5">
                                    <TableCell className="font-medium">
                                        <input type="radio" name="" id={''} />
                                    </TableCell>
                                    <TableCell className="font-medium">{pay.deposit}</TableCell>
                                    <TableCell>{pay.amount}</TableCell>
                                    <TableCell>{pay.description}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
