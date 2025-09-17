'use client';

import SearchInput from '@llh/components/search-input';
import { useDownloadCSVQuery } from '@llh/hooks/useDownloadCSV';
import { Card, CardContent, CardDescription, CardHeader } from '@packages/ui';
// import Pagination from '../../../../general/_component/Pagination';
import CustomLoader from '../../../../general/_component/Loader';
import Pagination2 from '../../../../general/_component/pagination2';
import { CustomButton } from '../../../../general/_component/CustomButton';
import { useFindAllInvestorsQuery } from '@llh/services/investor';
import { useGetPaginationQuery } from '@llh/hooks/usePagination/pagination2';
import { DateRange } from 'react-day-picker';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Filter from '../../../../general/fliter';
import InvestorTable from './index';
import { AgentTypes } from '@llh/_shared/namespace/agents';

interface InvestorCardedTableProps {
    agent?: AgentTypes;
}

export default function InvestorCardedTable({ agent }: InvestorCardedTableProps) {
    const router = useRouter();

    // Create a custom query function that fetches all investors
    const useFilteredInvestorsQuery = (params: any) => {
        return useFindAllInvestorsQuery({
            ...params,
            limit: 1000 // Get all investors to filter on frontend
        });
    };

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
    } = useGetPaginationQuery(useFilteredInvestorsQuery);

    // Filter investors by the current agent ID
    const filteredInvestors = data?.edges?.filter(investor => 
        investor.agent === agent?.id
    ) || [];

    // Create filtered data structure for the table
    const displayData = {
        ...data,
        edges: filteredInvestors,
        totalCount: filteredInvestors.length
    };

    // Debug logging
    console.log('InvestorCardedTable Debug:', {
        agentId: agent?.id,
        allInvestors: data?.edges?.length,
        filteredInvestors: filteredInvestors.length,
        filteredInvestorsData: filteredInvestors,
        allInvestorsData: data?.edges?.map(inv => ({ id: inv.id, agent: inv.agent, name: `${inv.firstName} ${inv.lastName}` }))
    });

    // For now, disable CSV export for filtered investors
    // const { handledownloadCSV, isLoading: isLoadingExport } = useDownloadCSVQuery(
    //     useLazyDownloadAdminCSVQuery,
    //     search,
    //     fromDate,
    //     toDate
    // );
    const isLoadingExport = false;

    const handleDateChange = (e: DateRange) => {
        handleSetFrom_ToDatae(e.from as Date, e.to as Date);
    };

    // Removed unused functions

    return (
        <div>
            <Card>
                <CardHeader className="grid gap-5">
                    <div className="flex items-center justify-between flex-wrap-reverse gap-3 pt-4">
                        <div className="w-60">
                            <SearchInput
                                placeholder="Search investors"
                                value={search}
                                onChange={(e) => handleSearch(e.target.value)}
                                type="text"
                            />
                        </div>
                        <div className="flex gap-4  items-center">
                            {/* <Filter selectedOption={''} handleSelectOptions={() => {}} /> */}
                            <CustomButton
                                disabled={true}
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
                    {isLoading ? <CustomLoader /> : <InvestorTable data={displayData?.edges} />}
                    <Pagination2
                        currentPage={currentPage}
                        limit={limit}
                        totalItems={displayData?.totalCount}
                        onPageChange={handlePageChange}
                        nextCursor={displayData?.pageInfo?.endCursor}
                        prevCursor={displayData?.pageInfo?.startCursor}
                        hasNextPage={displayData?.pageInfo?.hasNextPage}
                        hasPrevPage={displayData?.pageInfo?.hasPreviousPage}
                        isLoading={isLoading}
                    />
                </CardContent>
            </Card>
        </div>
    );
}
