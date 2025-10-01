'use client';

import SearchInput from '@llh/components/search-input';
import { useDownloadCSVQuery } from '@llh/hooks/useDownloadCSV';
import { Card, CardContent, CardDescription, CardHeader } from '@packages/ui';
import AuditLogsTable from './table';
// import Pagination from '../general/_component/Pagination';
import CustomLoader from '../general/_component/Loader';
import Pagination2 from '../general/_component/pagination2';
import { CustomButton } from '../general/_component/CustomButton';
import { useFindAllAuditLogsQuery, useLazyDownloadCSVQuery } from '@llh/services/auditLogs';
import { Calendar22 } from '@packages/date-picker2';
import { useGetPaginationQuery } from '@llh/hooks/usePagination/pagination2';
import { DateRange } from 'react-day-picker';
import Filter from '../general/fliter';
import { useState } from 'react';

export default function AuditLogsCardedTable() {
    const [filter, setFilter] = useState<Record<string, any>>({});
    const [args, setArgs] = useState<Record<string, any>>({});

    console.log(filter);

    const { data, currentPage, search, handleSearch, limit, handlePageChange, isLoading, fromDate, toDate } =
        useGetPaginationQuery(useFindAllAuditLogsQuery, { fromDate: args.startDate, toDate: args.endDate });

    const { handledownloadCSV, isLoading: isLoadingExport } = useDownloadCSVQuery(
        useLazyDownloadCSVQuery,
        search,
        fromDate,
        toDate
    );

    // const handleDateChange = (e: DateRange) => {
    //     handleSetFrom_ToDatae(e.from as Date, e.to as Date);
    // };

    const onFilter = () => {
        setArgs({ ...filter });
    };

    return (
        <div>
            <Card>
                <CardHeader className="grid gap-5">
                    <CardDescription className="flex items-center justify-between flex-wrap-reverse gap-3 pt-4">
                        <div className="w-60">
                            <SearchInput
                                placeholder="Search employee"
                                value={search}
                                onChange={(e) => handleSearch(e.target.value)}
                                type="text"
                            />
                        </div>
                        <div className="flex gap-4  items-center">
                            <Filter setFilter={setFilter} filter={filter} onFilter={onFilter} />
                            <CustomButton
                                disabled={isLoadingExport}
                                onClick={() => handledownloadCSV()}
                                variant="outline"
                            >
                                Export
                            </CustomButton>

                            {/* <Calendar22
                                showIcon={true}
                                className="flex justify-between w-32"
                                htmlFor=""
                                placeholder="Date"
                                onValueChange={(e) => handleDateChange(e as DateRange)}
                                variant={'range'}
                            /> */}
                        </div>
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {isLoading ? <CustomLoader /> : <AuditLogsTable data={data?.edges} />}
                    <Pagination2
                        currentPage={currentPage}
                        limit={limit}
                        totalItems={data?.totalCount}
                        onPageChange={handlePageChange}
                        nextCursor={data?.pageInfo?.endCursor}
                        prevCursor={data?.pageInfo?.startCursor}
                        hasNextPage={data?.pageInfo?.hasNextPage}
                        hasPrevPage={data?.pageInfo?.hasPreviousPage}
                        isLoading={isLoading}
                    />
                </CardContent>
            </Card>
        </div>
    );
}
