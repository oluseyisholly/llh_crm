'use client';

import SearchInput from '@llh/components/search-input';
import { useDownloadCSVQuery } from '@llh/hooks/useDownloadCSV';
import { Card, CardContent, CardDescription, CardHeader } from '@packages/ui';
// import Pagination from '../general/_component/Pagination';
import CustomLoader from '../../general/_component/Loader';
import Pagination2 from '../../general/_component/pagination2';
import { CustomButton } from '../../general/_component/CustomButton';
import { useLazyDownloadAdminCSVQuery } from '@llh/services/admin';
import { Calendar22 } from '@packages/date-picker2';
import { useGetPaginationQuery } from '@llh/hooks/usePagination/pagination2';
import { DateRange } from 'react-day-picker';
import RoleTable from './table';
import { useRouter } from 'next/navigation';
import Filter from '@llh/components/general/fliter';
import { useFindAllRoleQuery, useLazyDownloadRoleCSVQuery } from '@llh/services/roles';
import RequestTable from './table';
import { useFindAllRequestQuery } from '@llh/services/request';

export default function RequestCardedTable() {
    const router = useRouter();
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
    } = useGetPaginationQuery(useFindAllRequestQuery);

    const { handledownloadCSV, isLoading: isLoadingExport } = useDownloadCSVQuery(
        useLazyDownloadRoleCSVQuery,
        search,
        fromDate,
        toDate
    );

    const handleDateChange = (e: DateRange) => {
        handleSetFrom_ToDatae(e.from as Date, e.to as Date);
    };

    const handleCreateRequest = () => {
        router.push('/management/create-request');
    };

    return (
        <div>
            <Card>
                <CardHeader className="grid gap-5">
                    <CardDescription className="flex items-center justify-between flex-wrap-reverse gap-3 pt-4">
                        <div className="w-60">
                            <SearchInput
                                placeholder="Search requests"
                                value={search}
                                onChange={(e) => handleSearch(e.target.value)}
                                type="text"
                            />
                        </div>
                        <div className="flex gap-4 items-center">
                            {/* <Filter selectedOption={''} handleSelectOptions={() => {}} /> */}
                            <CustomButton
                                disabled={isLoadingExport}
                                onClick={() => handleCreateRequest()}
                                variant="primary"
                            >
                                Create Request
                            </CustomButton>
                        </div>
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {isLoading ? <CustomLoader /> : <RequestTable data={data?.edges} />}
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
