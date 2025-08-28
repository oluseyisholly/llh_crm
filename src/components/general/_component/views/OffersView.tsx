'use client';
import React, { useMemo, useState } from 'react';
import OffersTable from '../OffersTable';
import { Offer } from '../types/offers';
import { mockOffers } from '@llh/_shared/_utils/data';
import { useGetAllInvestorsOffersQuery } from '@llh/services';
import { formatOffers } from '@packages/utils/tableDataTransformer';
import { OfferNameSpace } from '@llh/_shared/namespace/offer';

// Mock data

export default function OffersView() {
    const [activeTab, setActiveTab] = useState<OfferNameSpace.OfferStatus>('request');
    const { data, isLoading, isError, isFetching } = useGetAllInvestorsOffersQuery({});
    const offers = useMemo<Offer[]>(() => {
        return data ? formatOffers(data) : [];
    }, [data]);

    const handleSearch = (query: string) => {
        console.log('Search query:', query);
    };

    return (
        <div className="p-6">
            <OffersTable
                offers={offers}
                isLoading={isLoading}
                isError={isError}
                activeTab={activeTab}
                onTabChange={setActiveTab}
                onSearch={handleSearch}
                itemsPerPage={10}
            />
        </div>
    );
}
