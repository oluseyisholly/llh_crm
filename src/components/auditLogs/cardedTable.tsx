'use client';

import SearchInput from '@llh/components/search-input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@packages/ui';
import AuditLogsTable from './table';
import Filter from '../general/fliter';
import { useGetAuditLogs } from '@llh/hooks/auditLogs/api';
// import Pagination from '../general/_component/Pagination';
import Pagination2 from '../general/_component/pagination2';
import CustomLoader from '../general/_component/Loader';

export default function AuditLogsCardedTable() {
    const { data, currentPage, search, handleSearch, limit, handlePageChange, isLoading } = useGetAuditLogs();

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
                        <div className="flex items-center">
                            <Filter />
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
