import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@packages/table';
import { NoTableData } from '@llh/components/general/noDataTablestate';
import { AdminTypes } from '@llh/_shared/namespace/admin';
import { useAppDispatch } from '@llh/redux/store';
import { useRouter } from 'next/navigation';
import { setadminDetails } from '@llh/redux/slices/admin';

export default function CommissionTable({ data }) {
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
                        <TableHead>Agent Name</TableHead>
                        <TableHead>Agent Code</TableHead>
                        <TableHead className="">No Of Investors</TableHead>
                        <TableHead className="">Total Transaction</TableHead>
                        <TableHead className="">Total Commision</TableHead>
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
                                <TableCell> {agent.code}</TableCell>
                                <TableCell>{agent.noofinvestors}</TableCell>
                                <TableCell>{agent.totalTransaction}</TableCell>

                                <TableCell>{agent.totalCommission}</TableCell>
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
        code: 'JA975348567',
        noofinvestors: 40,
        totalTransaction: '₦20,200,000,000',
        totalCommission: '₦20,200,000,000'
    },
    {
        id: 2,
        name: 'Joseph Ajayi',
        code: 'JA975348567',
        noofinvestors: 40,
        totalTransaction: '₦20,200,000,000',
        totalCommission: '₦20,200,000,000'
    },
    {
        id: 3,
        name: 'Joseph Ajayi',
        code: 'JA975348567',
        noofinvestors: 40,
        totalTransaction: '₦20,200,000,000',
        totalCommission: '₦20,200,000,000'
    },
    {
        id: 4,
        name: 'Joseph Ajayi',
        code: 'JA975348567',
        noofinvestors: 40,
        totalTransaction: '₦20,200,000,000',
        totalCommission: '₦20,200,000,000'
    }
];
