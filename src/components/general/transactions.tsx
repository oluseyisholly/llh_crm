'use client';

import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '../../../packages/table';

import { Badge } from '../../../packages/badge';
import SearchInput from '../search-input';
import { useRouter } from 'next/navigation';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@packages/card';
import Filter from './fliter';
import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import { ApiSingleResponse } from '@llh/_shared/namespace';
import { useFindAllTransactionsQuery } from '@llh/services';
import { IconLoader2 } from '@tabler/icons-react';
import { formatDate } from '@packages/utils/dateFormater';
import { Pagination } from '@packages/ui';
import { useState } from 'react';

type Transactions = {
    id: string;
    transactionId: string;
    name: string;
    district: string;
    amount: string;
    plots: string;
    date: string;
    status: 'Pending' | 'Received' | 'Failed';
};

// const transactions: Transactions[] = [
//     {
//         id: '1',
//         trxId: '#CRM478488484',
//         investorName: 'Olu Martins',
//         district: 'Marina Creek',
//         amount: '₦200,000,000',
//         plotSize: '14',
//         createAt: 'Jan 11, 2050',
//         status: 'Received'
//     },
// ];

type PlotData = {
    data: ApiSingleResponse<PlotNameSpace.Plot> | null;
};
export default function Transactions({ data }: PlotData) {
    const router = useRouter();
    const [filter, setFilter] = useState({});
    const { data: transactionsData, isLoading } = useFindAllTransactionsQuery({
        plotId: data?.data?.id
    });

    const onFilter = () => {
        console.log(filter);
    }

    return (
        <div>
            <Card>
                <CardHeader className="grid gap-5">
                    <CardTitle className="text-[24px] font-semibold">Transactions</CardTitle>
                    <CardDescription className="flex items-center justify-between flex-wrap-reverse gap-3 pt-4">
                        <div className="w-60">
                            <SearchInput placeholder="Search Transactions" value="" onChange={() => {}} type="text" />
                        </div>
                        <div className="flex items-center">
                            <Filter filter={filter} setFilter={setFilter} onFilter={onFilter}/>
                        </div>
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <IconLoader2 className="mr-2 h-10 w-10 animate-spin" />
                    ) : (
                        <Table>
                            <TableCaption></TableCaption>
                            <TableHeader>
                                <TableRow className="bg-[rgba(248,255,255,1)]  *:leading-7">
                                    <TableHead>Date</TableHead>
                                    <TableHead className="">Transaction ID</TableHead>
                                    <TableHead>Investor Name</TableHead>
                                    <TableHead>Account Number</TableHead>
                                    <TableHead>Districts</TableHead>
                                    <TableHead className="">Amount</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {transactionsData?.data?.edges.map((tran) => (
                                    <TableRow
                                        onClick={() => {
                                            router.push('/wallet/wallet2');
                                        }}
                                        key={tran.id}
                                        className=" *:py-3 cursor-pointer"
                                    >
                                        <TableCell>{formatDate(tran?.createdAt as string)} </TableCell>
                                        <TableCell>{tran.id}</TableCell>
                                        <TableCell>
                                            {' '}
                                            {`${tran?.investor?.firstName} ${tran?.investor?.lastName}`}
                                        </TableCell>
                                        <TableCell>{tran?.meta?.accountNumber}</TableCell>
                                        <TableCell className="">{tran?.plot?.district}</TableCell>
                                        <TableCell className="font-medium">{tran?.amount}</TableCell>
                                        <TableCell className="font-medium">
                                            {/* received */}
                                            {tran?.trxStatus === 'received' && (
                                                <Badge className="w-[80px] h-[25px] flex items-center justify-center bg-[rgba(228,243,225,1)] text-[rgba(70,137,57,1)] rounded-full">
                                                    <div className="w-2 h-2 rounded-full bg-[rgba(70,137,57,1)]"></div>
                                                    <p className="capitalize">{tran?.trxStatus}</p>
                                                </Badge>
                                            )}
                                            {/* pending */}
                                            {tran?.trxStatus === 'pending' && (
                                                <Badge className="w-[80px] h-[25px] flex items-center justify-center bg-[rgba(255,240,219,1)] text-[rgba(153,90,6,1)] rounded-full">
                                                    <div className="w-2 h-2 rounded-full bg-[rgba(153,90,6,1)]"></div>
                                                    <p className="capitalize">{tran?.trxStatus}</p>
                                                </Badge>
                                            )}

                                            {/* failed */}
                                            {tran?.trxStatus === 'failed' && (
                                                <Badge className="w-[80px] h-[25px] flex items-center justify-center bg-[rgba(255,225,230,1)] text-[rgba(214,47,75,1)] rounded-full">
                                                    <div className="w-2 h-2 rounded-full bg-[rgba(214,47,75,1)]"></div>
                                                    <p className="capitalize">{tran?.trxStatus}</p>
                                                </Badge>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>

            <Pagination />

            {/* pagination */}
            <div className="flex justify-between items-center h-[50px] w-full">
                <div className="text-[12px]">showing 1 of 1 result</div>
                <div></div>
            </div>
        </div>
    );
}
