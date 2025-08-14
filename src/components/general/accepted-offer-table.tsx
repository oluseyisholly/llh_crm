import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../../packages/table';

type Offer = {
    id: string;
    investor: string;
    plot: string;
    dueDate: string;
    letter: 'Preview Letter';
};

const offers: Offer[] = [
    {
        id: '0',
        investor: 'Olu Martins',
        plot: '2',
        dueDate: '14 days to offer expiration',
        letter: 'Preview Letter'
    },
    {
        id: '1',
        investor: 'Olu Martins',
        plot: '3',
        dueDate: '7 days to offer expiration',
        letter: 'Preview Letter'
    },
    {
        id: '2',
        investor: 'Olu Martins',
        plot: '4',
        dueDate: '14 days to offer expiration',
        letter: 'Preview Letter'
    },
    {
        id: '3',
        investor: 'Olu Martins',
        plot: '5',
        dueDate: '14 days to offer expiration',
        letter: 'Preview Letter'
    },
    {
        id: '4',
        investor: 'Olu Martins',
        plot: '2',
        dueDate: '9 days to offer expiration',
        letter: 'Preview Letter'
    },
    {
        id: '5',
        investor: 'Olu Martins',
        plot: '3',
        dueDate: '10 days to offer expiration',
        letter: 'Preview Letter'
    },
    {
        id: '6',
        investor: 'Olu Martins',
        plot: '2',
        dueDate: '11 days to offer expiration',
        letter: 'Preview Letter'
    }
];

export default function AcceptedOffer() {
    return (
        <Table>
            <TableHeader>
                <TableRow className="bg-[rgba(248,255,255,1)] *:leading-7 *:font-bold">
                    <TableHead className="">Investor Name</TableHead>
                    <TableHead className="w-28">Plots</TableHead>
                    <TableHead>DueDate</TableHead>
                    <TableHead className="text-left"></TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {offers.map((offer) => (
                    <TableRow key={offer.id} className=" leading-5 ">
                        <TableCell className="">{offer.investor}</TableCell>
                        <TableCell>{offer.plot}</TableCell>
                        <TableCell>{offer.dueDate}</TableCell>
                        <TableCell className="text-Green_primary font-medium">{offer.letter}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}
