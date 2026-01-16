import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@packages/table';
import { RoleTableProps } from '../../types';
import { NoTableData } from '@llh/components/general/noDataTablestate';
import { RoleRequest } from '@llh/_shared/namespace/role';
import { setRoleDetails } from '@llh/redux/slices/role';
import { useAppDispatch } from '@llh/redux/store';
import { useRouter } from 'next/navigation';

export default function RoleTable({ data }: RoleTableProps) {
    const dispatch = useAppDispatch();
    const router = useRouter();

    console.log(data);

    const handleClick = (role: RoleRequest) => {
        console.log('Clicked transaction:', role);
        dispatch(setRoleDetails(role));
        router.push('/management/role/edit');
    };

    return (
        <>
            <Table>
                <TableCaption></TableCaption>
                <TableHeader>
                    <TableRow className="bg-[rgba(248,255,255,1)]  *:leading-7">
                        <TableHead className="">Role</TableHead>
                        <TableHead>Department</TableHead>
                        <TableHead>Description</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.length === 0 ? (
                        <NoTableData />
                    ) : (
                        data?.map((role) => (
                            <TableRow
                                onClick={() => handleClick(role)}
                                key={role.id}
                                className=" *:py-3 cursor-pointer"
                            >
                                <TableCell>{role?.name} </TableCell>
                                <TableCell>{role?.department || 'N/A'} </TableCell>
                                <TableCell>{role?.description || 'N/A'} </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        </>
    );
}
