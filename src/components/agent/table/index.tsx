import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@packages/table';
import { NoTableData } from '@llh/components/general/noDataTablestate';
import { AdminTypes } from '@llh/_shared/namespace/admin';
import { useAppDispatch } from '@llh/redux/store';
import { useRouter } from 'next/navigation';
import { setadminDetails } from '@llh/redux/slices/admin';

export default function AgentTable({ data }) {
    const dispatch = useAppDispatch();
    const router = useRouter();

    const handleClick = (agent: any) => {
        console.log('Clicked agent:', agent);
        if (agent.id) {
            router.push(`/agent/${agent.id}`);
        }
    };

    const formatNaira = (amount: number) => `₦${(amount || 0).toLocaleString('en-NG')}`;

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
                    {!data || data.length === 0 ? (
                        <NoTableData />
                    ) : (
                        data?.map((agent) => {
                            const total = Number(agent.totalTransactions) || 0;
                            const commission = total * 0.05; // 5%
                            return (
                                <TableRow
                                    onClick={() => handleClick(agent)}
                                    key={agent.id}
                                    className=" *:py-3 cursor-pointer"
                                >
                                    <TableCell>{agent.firstName}</TableCell>
                                    <TableCell>{agent.agentCode || 'N/A'}</TableCell>
                                    <TableCell>{agent.noOfInvestors || 0}</TableCell>
                                    <TableCell>{formatNaira(total)}</TableCell>
                                    <TableCell>{formatNaira(commission)}</TableCell>
                                </TableRow>
                            );
                        })
                    )}
                </TableBody>
            </Table>
        </>
    );
}
