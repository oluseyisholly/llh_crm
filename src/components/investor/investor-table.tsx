'use client';
import { Button } from '@/packages/button';
import { Badge } from '@/packages/badge';
import SearchInput from '../search-input';
import { Pagination } from '@/packages/pagination';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../../packages/table';

import { Card, CardContent } from '../../../packages/card';
import Filter from '../general/fliter';
import { useRouter } from 'next/navigation';

type investorType = {
    id: string;
    name: string;
    email: string;
    phone: string;
    date: string;
    agent: string;
    status: 'Paid-Fully' | 'Paid-Part' | 'Default';
};

const investors: investorType[] = [
    {
        id: '1',
        name: 'Olu Martins',
        email: 'olumartins@gmail.com',
        phone: '+2348088049907',
        date: 'Jan 11, 2050',
        agent: 'Joseph Ajayi',
        status: 'Paid-Fully'
    },
    {
        id: '2',
        name: 'Olu Martins',
        email: 'olumartins@gmail.com',
        phone: '+2348088049907',
        date: 'Jan 11, 2050',
        agent: 'Joseph Ajayi',
        status: 'Paid-Part'
    },
    {
        id: '3',
        name: 'Olu Martins',
        email: 'olumartins@gmail.com',
        phone: '+2348088049907',
        date: 'Jan 11, 2050',
        agent: 'Joseph Ajayi',
        status: 'Paid-Fully'
    },
    {
        id: '4',
        name: 'Olu Martins',
        email: 'olumartins@gmail.com',
        phone: '+2348088049907',
        date: 'Jan 11, 2050',
        agent: 'Joseph Ajayi',
        status: 'Default'
    },
    {
        id: '5',
        name: 'Olu Martins',
        email: 'olumartins@gmail.com',
        phone: '+2348088049907',
        date: 'Jan 11, 2050',
        agent: 'Joseph Ajayi',
        status: 'Paid-Fully'
    },
    {
        id: '6',
        name: 'Olu Martins',
        email: 'olumartins@gmail.com',
        phone: '+2348088049907',
        date: 'Jan 11, 2050',
        agent: 'Joseph Ajayi',
        status: 'Default'
    },
    {
        id: '7',
        name: 'Olu Martins',
        email: 'olumartins@gmail.com',
        phone: '+2348088049907',
        date: 'Jan 11, 2050',
        agent: 'Joseph Ajayi',
        status: 'Paid-Fully'
    }
];

function InvestorTable() {
    const router = useRouter();
    return (
        <div>
            <Card>
                <CardContent className="p-6">
                    <div className=" rounded-[8px] bg-white">
                        <p className="font-semibold text-[24px] text-red">Investors</p>
                        {/*  */}
                        <div className="flex  justify-between mt-5 flex-wrap-reverse gap-3">
                            <div className="w-60">
                                <SearchInput
                                    placeholder="Search Transactions"
                                    value=""
                                    onChange={() => {}}
                                    type="text"
                                />
                            </div>
                            <div className="flex items-center flex-row-reverse sm:flex-row gap-7">
                                <Filter />
                                <Button
                                    onClick={() => {
                                        router.push('/investor/add');
                                    }}
                                    className="sm:flex p-1 sm:px-3 hover:opacity-80 hover:bg-Green_primary transition-all cursor-pointer rounded-[8px] bg-btn-primary sm:text-[16px] text-white"
                                >
                                    Add Investor
                                </Button>
                                {/* add investor button */}
                            </div>
                        </div>

                        {/* investors table */}
                        <Table className="mt-5 ">
                            <TableHeader className="bg-[rgba(248,255,255,1)] hover:bg-[rgba(248,255,255,1)]">
                                <TableRow>
                                    <TableHead className="">Investor Name</TableHead>
                                    <TableHead>Email Address</TableHead>
                                    <TableHead>Phone Number</TableHead>
                                    <TableHead className="">Date Added</TableHead>
                                    <TableHead className="">Agent</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {investors.map((investor) => (
                                    <TableRow
                                        onClick={() => {
                                            router.push('/investor/profile');
                                        }}
                                        key={investor.id}
                                        className="h-[60px] cursor-pointer"
                                    >
                                        <TableCell className="font-medium">{investor.name}</TableCell>
                                        <TableCell>{investor.email}</TableCell>
                                        <TableCell>{investor.phone}</TableCell>
                                        <TableCell className="">{investor.date}</TableCell>
                                        <TableCell>{investor.agent}</TableCell>
                                        <TableCell className="">
                                            {/* received */}
                                            {investor.status === 'Paid-Fully' && (
                                                <Badge className="w-[80px] h-[25px] flex items-center justify-center bg-[rgba(228,243,225,1)] text-[rgba(70,137,57,1)] rounded-full">
                                                    <div className="w-2 h-2 rounded-full bg-[rgba(70,137,57,1)]"></div>
                                                    <p>{investor.status}</p>
                                                </Badge>
                                            )}
                                            {/* pending */}
                                            {investor.status === 'Default' && (
                                                <Badge className="w-[80px] h-[25px] flex items-center justify-center bg-[rgba(255,240,219,1)] text-[rgba(153,90,6,1)] rounded-full">
                                                    <div className="w-2 h-2 rounded-full bg-[rgba(153,90,6,1)]"></div>
                                                    <p>{investor.status}</p>
                                                </Badge>
                                            )}

                                            {/* failed */}
                                            {investor.status === 'Paid-Part' && (
                                                <Badge className="w-[80px] h-[25px] flex items-center justify-center bg-[rgba(201,216,255,1))] text-[rgba(73,95,153,1)] rounded-full">
                                                    <div className="w-2 h-2 rounded-full bg-[rgba(73,95,153,1)]"></div>
                                                    <p>{investor.status}</p>
                                                </Badge>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
            {/* pagination */}
            <Pagination />
        </div>
    );
}

export default InvestorTable;
