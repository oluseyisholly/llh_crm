'use client';

import { useFormStatus } from 'react-dom';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../../packages/table';
import { Button } from '../../../packages';

type Offer = {
    id: string;
    date: string;
    time: string;
    investor: string;
    plot: string;
    status: 'request' | 'received' | 'accepted';
};

const offers: Offer[] = [
    {
        id: '0',
        date: 'Dec 03, 2025',
        investor: 'Olu Martins',
        time: '09:00AM',
        plot: '2',
        status: 'received'
    },
    {
        id: '1',
        date: 'Dec 03, 2025',
        investor: 'Olu Martins',
        time: '09:00AM',
        plot: '2',
        status: 'received'
    },
    {
        id: '2',
        date: 'Dec 03, 2025',
        investor: 'Olu Martins',
        time: '09:00AM',
        plot: '2',
        status: 'request'
    },
    {
        id: '3',
        date: 'Dec 03, 2025',
        investor: 'Olu Martins',
        time: '09:00AM',
        plot: '2',
        status: 'request'
    },
    {
        id: '4',
        date: 'Dec 03, 2025',
        investor: 'Olu Martins',
        time: '09:00AM',
        plot: '2',
        status: 'request'
    },
    {
        id: '5',
        date: 'Dec 03, 2025',
        investor: 'Olu Martins',
        time: '09:00AM',
        plot: '2',
        status: 'request'
    },
    {
        id: '6',
        date: 'Dec 03, 2025',
        investor: 'Olu Martins',
        time: '09:00AM',
        plot: '2',
        status: 'request'
    }
];

export default function RequestedOffer() {
    const { pending } = useFormStatus();

    return (
        <Table>
            <TableHeader>
                <TableRow className="bg-[rgba(248,255,255,1)] *:text-[14px] *:leading-7">
                    <TableHead className="">Date</TableHead>
                    <TableHead className="w-28">Time</TableHead>
                    <TableHead>Investor Name</TableHead>
                    <TableHead className="text-left">Plot</TableHead>
                    <TableHead className="text-left"></TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {offers.map((offer) => (
                    <TableRow key={offer.id} className=" leading-5 *:py-2">
                        <TableCell className="font-medium w-[200px]">{offer.date}</TableCell>
                        <TableCell className="w-[200px] font-medium">{offer.time}</TableCell>
                        <TableCell className="font-medium">{offer.investor}</TableCell>
                        <TableCell className="text-Green_primary text-[18px]">{offer.plot}</TableCell>
                        <TableCell className="font-medium text-right">
                            <Button className="text-[rgba(0,128,128,1)]  w-28 border-1 border-[rgba(0,128,128,1)] bg-white">
                                Send Offer
                            </Button>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}
