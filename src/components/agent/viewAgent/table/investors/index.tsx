import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@packages/table';
import { NoTableData } from '@llh/components/general/noDataTablestate';
import { AdminTypes } from '@llh/_shared/namespace/admin';
import { useAppDispatch } from '@llh/redux/store';
import { useRouter } from 'next/navigation';
import { setadminDetails } from '@llh/redux/slices/admin';

export default function InvestorTable({ data }) {
    const dispatch = useAppDispatch();
    const router = useRouter();

    const handleClick = (role: AdminTypes) => {
        console.log('Clicked transaction:', role);
        dispatch(setadminDetails(role));
        router.push('/management/edit-employee');
    };

    return (
        <>
            <Table>
                <TableCaption></TableCaption>
                <TableHeader>
                    <TableRow className="bg-[rgba(248,255,255,1)]  *:leading-7">
                        <TableHead>Investor Name</TableHead>
                        <TableHead>Email Address</TableHead>
                        <TableHead className="">Date</TableHead>
                        <TableHead className="">Phone Number</TableHead>
                        <TableHead className="">Account Number</TableHead>
                        <TableHead className="">Payment Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {agentData.length === 0 ? (
                        <NoTableData />
                    ) : (
                        agentData?.map((agent) => (
                            <TableRow
                                // onClick={() => handleClick(agent)}
                                key={agent.id}
                                className=" *:py-3 cursor-pointer"
                            >
                                <TableCell>{agent.name}</TableCell>
                                <TableCell> {agent.email}</TableCell>
                                <TableCell>{agent.date}</TableCell>
                                <TableCell>{agent.phoneNumber}</TableCell>

                                <TableCell>{agent.accountNumber}</TableCell>
                                <TableCell>{agent.paymentStatus}</TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        </>
    );
}

const agentData = [
    {
        id: 1,
        name: 'Joseph Ajayi',
        email: 'JA975348567',
        date: 'Jan 11, 2050',
        phoneNumber: '+2348088049907',
        accountNumber: '0243658709',
        paymentStatus: 'default'
    },
    {
        id: 2,
        name: 'Joseph Ajayi',
        email: 'JA975348567',
        date: 'Jan 11, 2050',
        phoneNumber: '+2348088049907',
        accountNumber: '0243658709',
        paymentStatus: 'default'
    },
    {
        id: 3,
        name: 'Joseph Ajayi',
        email: 'JA975348567',
        date: 'Jan 11, 2050',
        phoneNumber: '+2348088049907',
        accountNumber: '0243658709',
        paymentStatus: 'default'
    },
    {
        id: 4,
        name: 'Joseph Ajayi',
        email: 'JA975348567',
        date: 'Jan 11, 2050',
        phoneNumber: '+2348088049907',
        accountNumber: '0243658709',
        paymentStatus: 'default'
    }
];
