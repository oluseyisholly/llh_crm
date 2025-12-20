import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@packages/table';
import { NoTableData } from '@llh/components/general/noDataTablestate';
import { InvestorNameSpace } from '@llh/_shared/namespace/investor';
import { useAppDispatch, useAppSelector } from '@llh/redux/store';
import { useRouter } from 'next/navigation';
import { formatDateTime } from '@packages/utils/dateFormater';

interface InvestorTableProps {
    data?: InvestorNameSpace.Investor[];
}

export default function InvestorTable({ data }: InvestorTableProps) {
    const dispatch = useAppDispatch();
    const router = useRouter();
    const { auth } = useAppSelector((state) => state);
    const roleName = (auth?.authData?.roleData?.name || '').toLowerCase();
    const isAgent = roleName.includes('agent');

    const handleClick = (investor: InvestorNameSpace.Investor) => {
        if (isAgent) return; // disable navigation for agents
        router.push(`/investor/${investor.id}`);
    };

    return (
        <>
            <Table>
                <TableCaption></TableCaption>
                <TableHeader>
                    <TableRow className="bg-[rgba(248,255,255,1)]  *:leading-7">
                        <TableHead>Investor Name</TableHead>
                        <TableHead>Email Address</TableHead>
                        <TableHead className="">Date Registered</TableHead>
                        <TableHead className="">Phone Number</TableHead>
                        <TableHead className="">Account Number</TableHead>
                        <TableHead className="">Payment Status</TableHead>
                        <TableHead className="">KYC Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {!data || data.length === 0 ? (
                        <NoTableData />
                    ) : (
                        data?.map((investor) => (
                            <TableRow
                                onClick={() => handleClick(investor)}
                                key={investor.id}
                                className={`*:py-3 ${isAgent ? '' : 'cursor-pointer'}`}
                            >
                                <TableCell>{investor.firstName} {investor.lastName}</TableCell>
                                <TableCell>{investor.email}</TableCell>
                                <TableCell>{investor.createdAt ? formatDateTime(investor.createdAt) : 'N/A'}</TableCell>
                                <TableCell>{investor.phoneNumber}</TableCell>
                                <TableCell>{investor.meta?.accountNumber || 'N/A'}</TableCell>
                                <TableCell>{investor.status || 'N/A'}</TableCell>
                                <TableCell>
                                    {investor.kyc?.status ? (
                                        <span
                                            className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-[10px] font-medium whitespace-nowrap ${
                                                investor.kyc.status === 'approved' 
                                                    ? 'bg-green-100 text-green-700' 
                                                    : investor.kyc.status === 'declined'
                                                    ? 'bg-red-100 text-red-700'
                                                    : 'bg-yellow-100 text-yellow-700'
                                            }`}
                                        >
                                            {investor.kyc.status === 'approved' 
                                                ? 'Approved'
                                                : investor.kyc.status === 'declined'
                                                ? 'Declined'
                                                : 'Pending'}
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center justify-center px-3 py-1 rounded-full text-[10px] font-medium whitespace-nowrap bg-gray-100 text-gray-600">
                                            Not Started
                                        </span>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        </>
    );
}
