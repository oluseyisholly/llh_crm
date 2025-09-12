import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@packages/table';
import { NoTableData } from '@llh/components/general/noDataTablestate';
import { setRequestDetails } from '@llh/redux/slices/request';
import { useAppDispatch, useAppSelector } from '@llh/redux/store';
import { useRouter } from 'next/navigation';
import { RequestsType, RequestTableProps } from '@llh/_shared/namespace/request';
import StatusBar from '@packages/statusBar';

export default function RequestTable({ data }: RequestTableProps) {
    const dispatch = useAppDispatch();
    const router = useRouter();

    const { authData } = useAppSelector((state) => state.auth);

    console.log(data);

    const handleClick = (request: RequestsType) => {
        dispatch(setRequestDetails(request));
        router.push('/management/view-request');
    };

    return (
        <>
            <Table>
                <TableCaption></TableCaption>
                <TableHeader>
                    <TableRow className="bg-[rgba(248,255,255,1)]  *:leading-7">
                        <TableHead className="">Name</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Role Assigned</TableHead>
                        <TableHead className="">Status</TableHead>
                        <TableHead className="">type</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.length === 0 ? (
                        <NoTableData />
                    ) : (
                        data?.map((Request) => (
                            <TableRow
                                onClick={() => handleClick(Request)}
                                key={Request.id}
                                className=" *:py-3 cursor-pointer"
                            >
                                <TableCell>{`${Request.admin?.firstName} ${Request.admin?.lastName}`} </TableCell>
                                <TableCell>{Request?.description || 'N/A'} </TableCell>
                                <TableCell>{Request?.role?.name || 'N/A'} </TableCell>
                                <TableCell>{<StatusBar variant={Request?.status as string} />} </TableCell>
                                <TableCell>{Request?.adminId === authData?.id ? "outgoing" : "incoming"} </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        </>
    );
}
