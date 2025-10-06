'use client';
import { OfferNameSpace } from '@llh/_shared/namespace/offer';
import { useGetAllInvestorsOffersQuery } from '@llh/services';
import { formatOffers } from '@packages/utils/tableDataTransformer';
import { useMemo, useState } from 'react';
import OffersTable from '../OffersTable';
import { Offer } from '../types/offers';

// Mock data

export default function OffersView() {
    const [activeTab, setActiveTab] = useState<OfferNameSpace.OfferStatus>('request');
    const { data, isLoading, isError } = useGetAllInvestorsOffersQuery({});
    console.log(data);
    const offers = useMemo<Offer[]>(() => {
        return data ? formatOffers(data) : [];
    }, [data]);

    const handleSearch = (query: string) => {
        // console.log('Search query:', query);
    };

    return (
        <div className="border shadow rounded p-5 bg-white">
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
