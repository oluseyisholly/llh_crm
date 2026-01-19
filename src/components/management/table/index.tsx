import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@packages/table';
import { AdminTableProps } from '../types';
import { NoTableData } from '@llh/components/general/noDataTablestate';
import { AdminTypes } from '@llh/_shared/namespace/admin';
import { useAppDispatch } from '@llh/redux/store';
import { useRouter } from 'next/navigation';
import { setadminDetails } from '@llh/redux/slices/admin';

export default function AdminTable({ data }: AdminTableProps) {
    const dispatch = useAppDispatch();
    const router = useRouter();

    const handleClick = (role: AdminTypes) => {
        console.log('Clicked transaction:', role);
        dispatch(setadminDetails(role));
        router.push('/management/view');
    };

    return (
        <>
            <Table>
                <TableCaption></TableCaption>
                <TableHeader>
                    <TableRow className="bg-[rgba(248,255,255,1)]  *:leading-7">
                        <TableHead>Name</TableHead>
                        <TableHead>Email Address</TableHead>
                        <TableHead className="">Role</TableHead>
                        <TableHead className="">Department</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.length === 0 ? (
                        <NoTableData />
                    ) : (
                        data?.map((admin) => (
                            <TableRow
                                onClick={() => handleClick(admin)}
                                key={admin.id}
                                className=" *:py-3 cursor-pointer"
                            >
                                <TableCell>
                                    {admin?.firstName ? `${admin?.firstName} ${admin?.lastName}` : 'N/A'}
                                </TableCell>
                                <TableCell> {admin?.email ? `${admin?.email}` : 'N/A'}</TableCell>
                                <TableCell className="font-medium">{admin.roleData?.name}</TableCell>
                                <TableCell>{admin.roleData?.department || 'N/A'}</TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        </>
    );
}
