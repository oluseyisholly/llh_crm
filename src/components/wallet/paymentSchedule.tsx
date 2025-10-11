import { Card, CardContent, CardDescription, CardHeader, Input } from '@packages/ui';
import { useEffect, useState } from 'react';
import PaymentScheduleTable from './table/paymentScheduleTable';
import { useQuery } from 'react-query';
import { fetchPayment } from '@llh/queries/transaction';
import CustomLoader from '../general/_component/Loader';
import CursorPagination from '../_shared/Table/CursorPagination';
import { instance } from '@llh/queries/base';

const PaymentSchedule = () => {
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [pageInfo, setPageInfo] = useState({
        hasNextPage: false,
        hasPreviousPage: false,
        startCursor: '',
        endCursor: ''
    });

    const { data, isLoading } = useQuery(['payments', page, search], () => fetchPayment(page, search));

    useEffect(() => {
        const limit = 10;
        if (data && data?.total) {
            const total = Number(data.total);
            const totalPages = Math.ceil(total / limit);

            setPageInfo((prev) => ({
                ...prev,
                hasPreviousPage: page > 1,
                hasNextPage: page < totalPages
            }));
        }
    }, [data, page]);

    const downloadCSV = async () => {
        try {
            const response = await instance().get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/payments/download`, {
                responseType: 'blob'
                // params: { ...(subSearch && { search: subSearch }) }
            });

            // Create a download link dynamically
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'payment.csv'); // filename
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error('Error downloading CSV:', error);
        }
    };

    const onPageNavigate = (section: string, value: string) => {
        console.log(value);
        if (section === 'prev') return setPage((prev) => prev - 1);
        if (section === 'next') return setPage((prev) => prev + 1);
    };

    return (
        <Card>
            <CardHeader className="grid gap-5">
                <CardDescription className="flex items-center justify-between flex-wrap-reverse gap-3 pt-4">
                    <div className="w-60">
                        <Input
                            placeholder="Search"
                            label="Search"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            type="text"
                        />
                    </div>
                    <div className="flex gap-4 items-center">
                        <div className="flex gap-4 flex-wrap">
                            {/* <div
                                className="flex items-center w-full gap-2 h-[48px] sm:w-auto"
                                role="group"
                                aria-label="Filter controls"
                            >
                                <div className="w-[117px] cursor-pointer h-[48px] flex items-center border-[1px] border-[#D5D7DA] rounded-[8px] justify-center">
                                    <FunnelIcon className="w-3 h-3 mr-2" aria-hidden="true" />
                                    <p className="text-[#414651] text-[14px]">Filter</p>
                                </div>
                            </div> */}
                            <div className="relative group">
                                <button
                                    onClick={downloadCSV}
                                    className="h-10 sm:h-[48px] sm:w-[136px] w-[135px] bg-[#ffffff] cursor-pointer transition-all text-black text-[14px] sm:text-[18px] font-medium rounded-[8px] flex items-center justify-center border-[rgba(0,128,128,1)] border-[1px]"
                                >
                                    <span>Export</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </CardDescription>
            </CardHeader>
            <CardContent>
                {isLoading ? <CustomLoader /> : <PaymentScheduleTable data={data?.payments || []} />}
                <CursorPagination
                    edges={[]}
                    totalCount={data?.total || 0}
                    pageInfo={pageInfo}
                    onChange={onPageNavigate}
                />
            </CardContent>
        </Card>
    );
};

export default PaymentSchedule;
