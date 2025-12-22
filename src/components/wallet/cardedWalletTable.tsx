'use client';

import SearchInput from '@llh/components/search-input';
import { Card, CardContent, CardDescription, CardHeader } from '@packages/ui';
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
import { DateRange } from 'react-day-picker';
import { useState } from 'react';

export default function TransactionsCardedTable() {
    const [selectedOption, setSelectedOption] = useState('');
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
    } = useGetPaginationQuery(useFindAllTransactionsQuery, {
        trxStatus: selectedOption,
        fromDate: args.startDate,
        toDate: args.endDate
    });

    const { handledownloadCSV, isLoading: isLoadingExport } = useDownloadCSVQuery(
        useLazyDownloadTransactionCSVQuery,
        search,
        fromDate,
        toDate,
        { trxStatus: selectedOption }
    );

    const handleDateChange = (e: DateRange) => {
        handleSetFrom_ToDatae(e.from as Date, e.to as Date);
    };

    const handleSelectOptions = (item: string) => {
        setSelectedOption(item);
    };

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
                                placeholder="Search transactions"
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
