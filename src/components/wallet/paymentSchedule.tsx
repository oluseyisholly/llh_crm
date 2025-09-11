import { Card, CardContent, CardDescription, CardHeader, Input } from '@packages/ui';
import { useState } from 'react';
import PaymentScheduleTable from './table/paymentScheduleTable';
import { FunnelIcon } from 'lucide-react';

const PaymentSchedule = () => {
    const [search, setSearch] = useState('');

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
                            <div
                                className="flex items-center w-full gap-2 h-[48px] sm:w-auto"
                                role="group"
                                aria-label="Filter controls"
                            >
                                <div className='w-[117px] cursor-pointer h-[48px] flex items-center border-[1px] border-[#D5D7DA] rounded-[8px] justify-center'>
                                <FunnelIcon className="w-3 h-3 mr-2" aria-hidden="true" />
                                <p className='text-[#414651] text-[14px]'>Filter</p>
                                </div>
                            </div>
                            <div className="relative group">
                                <button
                                    // onClick={downloadCSV}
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
                {/* {isLoading ? <CustomLoader /> : <TransactionsTable data={data?.edges} />} */}
                <PaymentScheduleTable data={[]} />
                {/* <Pagination2
                    currentPage={currentPage}
                    limit={limit}
                    totalItems={data?.totalCount}
                    onPageChange={handlePageChange}
                    nextCursor={data?.pageInfo?.endCursor}
                    prevCursor={data?.pageInfo?.startCursor}
                    hasNextPage={data?.pageInfo?.hasNextPage}
                    hasPrevPage={data?.pageInfo?.hasPreviousPage}
                    isLoading={isLoading}
                /> */}
            </CardContent>
        </Card>
    );
};

export default PaymentSchedule;
