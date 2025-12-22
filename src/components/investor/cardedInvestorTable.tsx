'use client';

import SearchInput from '@llh/components/search-input';
import { Card, CardContent, CardDescription, CardHeader } from '@packages/ui';
import Filter from '../general/fliter';
import Pagination2 from '../general/_component/pagination2';
import CustomLoader from '../general/_component/Loader';
import { useGetPaginationQuery } from '@llh/hooks/usePagination/pagination2';
import { CustomButton } from '../general/_component/CustomButton';
import { useDownloadCSVQuery } from '@llh/hooks/useDownloadCSV';
import { DateRange } from 'react-day-picker';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useFindAllInvestorsQuery, useLazyDownloadInvestorCSVQuery } from '@llh/services/investor';
import InvestorTable from './table/investorTable';

export default function InvestorCardedTable() {
    const [selectedOption, setSelectedOption] = useState('');
    const router = useRouter();
    const [filter, setFilter] = useState<Record<string, any>>({});
    const [args, setArgs] = useState<Record<string, any>>({});

    const {
        data,
        currentPage,
        search,
        handleSearch,
        limit,
        handlePageChange,
        isLoading,
        fromDate,
        toDate,
        handleSetFrom_ToDatae
    } = useGetPaginationQuery(useFindAllInvestorsQuery, { ...args });

    const { handledownloadCSV, isLoading: isLoadingExport } = useDownloadCSVQuery(
        useLazyDownloadInvestorCSVQuery,
        search,
        fromDate,
        toDate,
        { trxStatus: selectedOption }
    );

    const onFilter = () => {
        setArgs({ ...filter });
    };

    const handleDateChange = (e: DateRange) => {
        handleSetFrom_ToDatae(e.from as Date, e.to as Date);
    };

    const handleSelectOptions = (item: string) => {
        setSelectedOption(item);
    };

    const handleAddInvestor = () => {
        router.push('/investor/create');
    };

    return (
        <div>
            <Card>
                <CardHeader className="grid gap-5">
                    <CardDescription className="flex items-center justify-between flex-wrap-reverse gap-3 pt-4">
                        <div className="w-60">
                            <SearchInput
                                placeholder="Search investors"
                                value={search}
                                onChange={(e) => handleSearch(e.target.value)}
                                type="text"
                            />
                        </div>
                        <div className="flex gap-4 items-center">
                            <Filter setFilter={setFilter} filter={filter} onFilter={onFilter} />
                            <CustomButton
                                onClick={() => handledownloadCSV()}
                                disabled={isLoadingExport}
                                variant="outline"
                            >
                                Export
                            </CustomButton>
                            <CustomButton onClick={() => handleAddInvestor()} variant="primary">
                                Add Investor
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
                    {isLoading ? <CustomLoader /> : <InvestorTable data={data?.edges} />}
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
