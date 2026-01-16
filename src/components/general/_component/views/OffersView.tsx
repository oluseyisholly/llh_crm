'use client';
import { OfferNameSpace } from '@llh/_shared/namespace/offer';
import { useGetAllInvestorsOffersQuery } from '@llh/services';
import { formatOffers } from '@packages/utils/tableDataTransformer';
import { useMemo, useState } from 'react';
import OffersTable from '../OffersTable';
import { Offer } from '../types/offers';
import Pagination2 from '../pagination2';
import { useGetPaginationQuery } from '@llh/hooks/usePagination/pagination2';
import { Calendar22 } from '@packages/date-picker2';

// Mock data

export default function OffersView() {
    const [activeTab, setActiveTab] = useState<OfferNameSpace.OfferStatus>('request');
    const [search, setSearch] = useState<string>('');
    const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);

    const {
        data: offers,
        currentPage,
        limit,
        handlePageChange,
        isLoading,
        fromDate,
        toDate,
        handleSetFrom_ToDatae,
        dateRange
    } = useGetPaginationQuery(useGetAllInvestorsOffersQuery, {
        status: activeTab,
        search
    });

    const handleSearch = (query: string) => {
        setSearch(query);
    };

    return (
        <div className="border shadow rounded p-5 bg-white">
            <div className="mb-4 flex items-center gap-4">
                <div className="relative">
                    <button
                        onClick={() => setIsDatePickerOpen(!isDatePickerOpen)}
                        className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 flex items-center gap-2"
                    >
                        <img src={'/images/calendar-2.svg'} alt="calendar" className="w-4 h-4" />
                        {fromDate && toDate ? `${fromDate} - ${toDate}` : 'Filter by Date'}
                    </button>
                    {isDatePickerOpen && (
                        <div className="absolute z-10 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg">
                            <Calendar22
                                variant="range"
                                value={dateRange}
                                onValueChange={(range) => {
                                    if (range && typeof range === 'object' && 'from' in range && 'to' in range && range.from && range.to) {
                                        handleSetFrom_ToDatae(range.from, range.to);
                                        setIsDatePickerOpen(false);
                                    }
                                }}
                                open={isDatePickerOpen}
                                onOpenChange={(open) => {
                                    setIsDatePickerOpen(open);
                                }}
                                className=""
                                htmlFor="date-range"
                                placeholder=""
                                showIcon={false}
                            />
                        </div>
                    )}
                </div>
            </div>
            <OffersTable
                offers={formatOffers(offers?.edges)}
                isLoading={isLoading}
                activeTab={activeTab}
                onTabChange={setActiveTab}
                onSearch={handleSearch}
                itemsPerPage={10}
            />
            <div className="mt-5">
                <Pagination2
                    currentPage={currentPage}
                    limit={limit}
                    totalItems={offers?.totalCount}
                    onPageChange={handlePageChange}
                    nextCursor={offers?.pageInfo?.endCursor}
                    prevCursor={offers?.pageInfo?.startCursor}
                    hasNextPage={offers?.pageInfo?.hasNextPage}
                    hasPrevPage={offers?.pageInfo?.hasPreviousPage}
                    isLoading={isLoading}
                />
            </div>
        </div>
    );
}
