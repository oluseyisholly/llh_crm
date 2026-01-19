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
import { actionKeys, findAction, ModuleKeys } from '@llh/utils/permissions';
import { useAppSelector } from '@llh/redux/store';

export default function RoleCardedTable() {
    const { permission: permissionData } = useAppSelector((state) => state);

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
    } = useGetPaginationQuery(useFindAllRoleQuery);

    const canAddRole = findAction(ModuleKeys.role, actionKeys.canCreate, permissionData);

    const { handledownloadCSV, isLoading: isLoadingExport } = useDownloadCSVQuery(
        useLazyDownloadRoleCSVQuery,
        search,
        fromDate,
        toDate
    );

    // Debug logging
    console.log('Role Table Debug:', {
        canAddRole,
        isLoadingExport,
        buttonDisabled: isLoadingExport
    });

    const handleDateChange = (e: DateRange) => {
        handleSetFrom_ToDatae(e.from as Date, e.to as Date);
    };

    const handleAddNewRole = () => {
        try {
            console.log('Add New Role clicked, navigating to /management/role/add');
            router.push('/management/role/add');
        } catch (error) {
            console.error('Error navigating to add role page:', error);
            // Fallback: use window.location if router.push fails
            window.location.href = '/management/role/add';
        }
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
                        <div className="flex gap-4 items-center">
                            {/* <Filter selectedOption={''} handleSelectOptions={() => {}} /> */}
                            {canAddRole && (
                                <CustomButton
                                    disabled={isLoadingExport}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        handleAddNewRole();
                                    }}
                                    variant="primary"
                                >
                                    Add New Role
                                </CustomButton>
                            )}
                        </div>
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {isLoading ? <CustomLoader /> : <RoleTable data={data?.edges} />}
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
