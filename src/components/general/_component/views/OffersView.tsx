'use client';
import { OfferNameSpace } from '@llh/_shared/namespace/offer';
import { useGetAllInvestorsOffersQuery } from '@llh/services';
import { formatOffers } from '@packages/utils/tableDataTransformer';
import { useMemo, useState } from 'react';
import OffersTable from '../OffersTable';
import { Offer } from '../types/offers';
import Pagination2 from '../pagination2';
import { useGetPaginationQuery } from '@llh/hooks/usePagination/pagination2';

// Mock data

export default function OffersView() {
    const [activeTab, setActiveTab] = useState<OfferNameSpace.OfferStatus>('request');
    const [search, setSearch] = useState<string>('');

    // const { data, isLoading, isError } = useGetAllInvestorsOffersQuery({});
    // const offers = useMemo<Offer[]>(() => {
    //     return data ? formatOffers(data) : [];
    // }, [data]);

    const {
        data: offers,
        currentPage,
        limit,
        handlePageChange,
        isLoading,
        fromDate,
        toDate
    } = useGetPaginationQuery(useGetAllInvestorsOffersQuery, {
        status: activeTab,
        search
    });

    const handleSearch = (query: string) => {

        console.log(query)
        setSearch(query);
    };

    return (
        <div className="border shadow rounded p-5 bg-white">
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
