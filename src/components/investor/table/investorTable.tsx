import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@packages/table';
import { formatDateTime } from '@packages/utils/dateFormater';
import { formartToNaira } from '@llh/utils';
import { useRouter } from 'next/navigation';
import StatusBar from '@packages/statusBar';
import { useAppDispatch } from '@llh/redux/store';
import { NoTableData } from '@llh/components/general/noDataTablestate';
import { Investor } from '@llh/components/wallet/table/types';
import { InvestorNameSpace } from '@llh/_shared/namespace/investor';
import Image from 'next/image';

export type InvestorTableProps = {
    data: InvestorNameSpace.Investor[];
};

export default function InvestorTable({ data }: InvestorTableProps) {
    const router = useRouter();
    const dispatch = useAppDispatch();

    const handleViewInvestor = (investor: InvestorNameSpace.Investor) => {
        router.push(`/investor/${investor.id}/profile`);
    };

    return (
        <>
            <Table>
                <TableCaption></TableCaption>
                <TableHeader>
                    <TableRow className="bg-[rgba(248,255,255,1)]  *:leading-7">
                        <TableHead className="">Investor Name</TableHead>
                        <TableHead className="">Investor Email</TableHead>

                        <TableHead className="">Phone Number</TableHead>
                        <TableHead className="">Type</TableHead>

                        <TableHead>Account Nummber</TableHead>
                        <TableHead>Agent</TableHead>
                        <TableHead className="">Offer Status</TableHead>
                        <TableHead className="">Payment Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.length === 0 ? (
                        <NoTableData />
                    ) : (
                        data?.map((investor) => (
                            <TableRow
                                onClick={() => handleViewInvestor(investor)}
                                key={investor.id}
                                className=" *:py-3 cursor-pointer"
                            >
                                <TableCell>
                                    <div className="flex items-center justify-between gap-2">
                                        {`${investor?.firstName || ''} ${investor?.lastName || ''}`}
                                        <Image
                                            src={
                                                investor?.verified
                                                    ? '/images/verified-tick.png'
                                                    : '/images/unverified-tick.png'
                                            }
                                            width={20}
                                            height={20}
                                            alt="Verification tick"
                                            className="shrink-0"
                                        />
                                    </div>
                                </TableCell>
                                <TableCell>{investor?.email}</TableCell>

                                <TableCell>
                                    {`${investor?.meta?.countryCode || ''}${investor?.phoneNumber || ''}`}
                                </TableCell>
                                <TableCell>{investor?.meta?.name ? 'CP' : 'I'}</TableCell>
                                <TableCell>{investor?.meta?.accountNumber}</TableCell>

                                <TableCell>{investor?.meta?.agentName}</TableCell>
                                <TableCell>{<StatusBar variant={investor?.meta?.offerStatus} />}</TableCell>
                                <TableCell>{<StatusBar variant={investor?.status} />}</TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        </>
    );
}
