'use client';

import SearchInput from '@llh/components/search-input';
import { useGetAuditLogs } from '@llh/hooks/auditLogs/api';
import { useDownloadCSVQuery } from '@llh/hooks/useDownloadCSV';
import { Card, CardContent, CardDescription, CardHeader } from '@packages/ui';
import Filter from '../general/fliter';
import AuditLogsTable from './table';
// import Pagination from '../general/_component/Pagination';
import CustomLoader from '../general/_component/Loader';
import Pagination2 from '../general/_component/pagination2';
import { CustomButton } from '../general/_component/CustomButton';
import { useFindAllAuditLogsQuery, useLazyDownloadCSVQuery } from '@llh/services/auditLogs';
import { Calendar22 } from '@packages/date-picker2';
import { formatDateForPostgres } from '@llh/utils';
import { useGetPaginationQuery } from '@llh/hooks/usePagination/pagination2';
import { DateRange } from 'react-day-picker';
import { useState } from 'react';

export default function AuditLogsCardedTable() {
    const {
        data,
        currentPage,
        search,
        handleSearch,
        limit,
        handlePageChange,
        isLoading,
        handleSetFrom_ToDatae,
        fromDate,
        toDate
    } = useGetPaginationQuery(useFindAllAuditLogsQuery);

    const { handledownloadCSV, isLoading: isLoadingExport } = useDownloadCSVQuery(
        useLazyDownloadCSVQuery,
        search,
        fromDate,
        toDate
    );

    const handleDateChange = (e: DateRange) => {
        handleSetFrom_ToDatae(formatDateForPostgres(e.from), formatDateForPostgres(e.to));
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
                            <CustomButton
                                disabled={isLoadingExport}
                                onClick={() => handledownloadCSV()}
                                variant="outline"
                            >
                                Export
                            </CustomButton>


                            <Calendar22
                                showIcon={true}
                                className="flex justify-between w-32"
                                htmlFor=""
                                placeholder="Date"
                                onValueChange={(e) => handleDateChange(e as DateRange)}
                                variant={'range'}
                            />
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
