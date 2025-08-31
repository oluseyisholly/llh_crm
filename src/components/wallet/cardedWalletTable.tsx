'use client';

import SearchInput from '@llh/components/search-input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@packages/ui';
import TransactionsTable from './table';
import Filter from '../general/fliter';
import Pagination2 from '../general/_component/pagination2';
import CustomLoader from '../general/_component/Loader';
import { useGetPaginationQuery } from '@llh/hooks/usePagination/pagination2';
import { useFindAllTransactionsQuery } from '@llh/services';
import { CustomButton } from '../general/_component/CustomButton';
import { useLazyDownloadTransactionCSVQuery } from '@llh/services/transaction';
import { useDownloadCSVQuery } from '@llh/hooks/useDownloadCSV';
import { Calendar22 } from '@packages/date-picker2';
import { formatDateForPostgres } from '@llh/utils';
import { DateRange } from 'react-day-picker';
import { useState } from 'react';

export default function TransactionsCardedTable() {
    const [selectedOption, setSelectedOption] = useState('');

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
    } = useGetPaginationQuery(useFindAllTransactionsQuery, { trxStatus: selectedOption });

    const { handledownloadCSV, isLoading: isLoadingExport } = useDownloadCSVQuery(
        useLazyDownloadTransactionCSVQuery,
        search,
        fromDate,
        toDate,
        { trxStatus: selectedOption }
    );

    const handleDateChange = (e: DateRange) => {
        handleSetFrom_ToDatae(formatDateForPostgres(e.from), formatDateForPostgres(e.to));
    };

    const handleSelectOptions = (item: string) => {
        setSelectedOption(item);
    };

    return (
        <div>
            <Card>
                <CardHeader className="grid gap-5">
                    <CardDescription className="flex items-center justify-between flex-wrap-reverse gap-3 pt-4">
                        <div className="w-60">
                            <SearchInput
                                placeholder="Search transactions"
                                value={search}
                                onChange={(e) => handleSearch(e.target.value)}
                                type="text"
                            />
                        </div>
                        <div className="flex gap-4 items-center">
                            <Filter
                                filterOptions={['pending', 'received', 'failed']}
                                handleSelectOptions={handleSelectOptions}
                                selectedOption={selectedOption}
                            />
                            <CustomButton
                                onClick={() => handledownloadCSV()}
                                disabled={isLoadingExport}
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
                    {isLoading ? <CustomLoader /> : <TransactionsTable data={data?.edges} />}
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
