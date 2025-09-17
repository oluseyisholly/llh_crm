'use client';

import SearchInput from '@llh/components/search-input';
import { useDownloadCSVQuery } from '@llh/hooks/useDownloadCSV';
import { Card, CardContent, CardDescription, CardHeader } from '@packages/ui';
// import Pagination from '../general/_component/Pagination';
import CustomLoader from '../general/_component/Loader';
import Pagination2 from '../general/_component/pagination2';
import { CustomButton } from '../general/_component/CustomButton';
import { useFindAllAgentsQuery } from '@llh/services/agent';
import { useGetPaginationQuery } from '@llh/hooks/usePagination/pagination2';
import { DateRange } from 'react-day-picker';
import { useRouter } from 'next/navigation';
import Filter from '../general/fliter';
import AgentTable from './table';

export default function AgentCardedTable() {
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
    } = useGetPaginationQuery(useFindAllAgentsQuery);

    // Note: CSV download functionality would need to be implemented for agents
    // const { handledownloadCSV, isLoading: isLoadingExport } = useDownloadCSVQuery(
    //     useLazyDownloadAdminCSVQuery,
    //     search,
    //     fromDate,
    //     toDate
    // );

    const handleDateChange = (e: DateRange) => {
        handleSetFrom_ToDatae(e.from as Date, e.to as Date);
    };

    const handleManageRoles = () => {
        router.push('/management/role');
    };

    const handleAddEmployee = () => {
        router.push('/management/add-employee');
    };

    const handleExport = () => {
        const rows = (data?.edges || []).map((agent: any) => ({
            'Agent Name': agent.firstName,
            'Agent Code': agent.agentCode || 'N/A',
            'No Of Investors': agent.noOfInvestors || '0',
            'Total Transaction': agent.totalTransactions || '0',
            'Total Commission': '0'
        }));

        const headers = ['Agent Name','Agent Code','No Of Investors','Total Transaction','Total Commission'];
        const csv = [headers.join(','), ...rows.map(r => headers.map(h => `"${String((r as any)[h] ?? '').replace(/"/g, '""')}"`).join(','))].join('\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', 'agents.csv');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    return (
        <div>
            <Card>
                <CardHeader className="grid gap-5">
                    <div className="flex items-center justify-between flex-wrap-reverse gap-3 pt-4">
                        <div className="w-60">
                            <SearchInput
                                placeholder="Search agents"
                                value={search}
                                onChange={(e) => handleSearch(e.target.value)}
                                type="text"
                            />
                        </div>
                        <div className="flex gap-4  items-center">
                            {/* <Filter selectedOption={''} handleSelectOptions={() => {}} /> */}
                            <CustomButton
                                disabled={false}
                                onClick={handleExport}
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
                    </div>
                </CardHeader>
                <CardContent>
                    {isLoading ? <CustomLoader /> : <AgentTable data={data?.edges} />}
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
