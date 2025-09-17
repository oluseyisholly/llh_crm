'use client';

import SearchInput from '@llh/components/search-input';
import { useDownloadCSVQuery } from '@llh/hooks/useDownloadCSV';
import { Card, CardContent, CardDescription, CardHeader } from '@packages/ui';
import AdminTable from './table';
// import Pagination from '../general/_component/Pagination';
import CustomLoader from '../general/_component/Loader';
import Pagination2 from '../general/_component/pagination2';
import { CustomButton } from '../general/_component/CustomButton';
import { useFindAllAdminQuery, useLazyDownloadAdminCSVQuery } from '@llh/services/admin';
import { useGetPaginationQuery } from '@llh/hooks/usePagination/pagination2';
import { DateRange } from 'react-day-picker';
import { useRouter } from 'next/navigation';
import Filter from '../general/fliter';
import { useAppSelector } from '@llh/redux/store';
import { actionKeys, findAction, ModuleKeys } from '@llh/utils/permissions';

export default function AdminCardedTable() {
    const router = useRouter();
    const permissionData = useAppSelector((state) => state.permission);

    const canViewRole = findAction(ModuleKeys.role, actionKeys.canView, permissionData);
    const canAddAdmin = findAction(ModuleKeys.admin, actionKeys.canCreate, permissionData);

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
    } = useGetPaginationQuery(useFindAllAdminQuery);

    const { handledownloadCSV, isLoading: isLoadingExport } = useDownloadCSVQuery(
        useLazyDownloadAdminCSVQuery,
        search,
        fromDate,
        toDate
    );

    const handleDateChange = (e: DateRange) => {
        handleSetFrom_ToDatae(e.from as Date, e.to as Date);
    };

    const handleManageRoles = () => {
        router.push('/management/role');
    };

    const handleAddEmployee = () => {
        router.push('/management/add-employee');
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
                            {/* <Filter selectedOption={''} handleSelectOptions={() => {}} /> */}

                            {canViewRole && (
                                <CustomButton
                                    disabled={isLoadingExport}
                                    onClick={() => handleManageRoles()}
                                    variant="outline"
                                >
                                    Manage Roles
                                </CustomButton>
                            )}

                            {canAddAdmin && (
                                <CustomButton
                                    disabled={isLoadingExport}
                                    onClick={() => handleAddEmployee()}
                                    variant="primary"
                                >
                                    Add Employee
                                </CustomButton>
                            )}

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
                    {isLoading ? <CustomLoader /> : <AdminTable data={data?.edges} />}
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
