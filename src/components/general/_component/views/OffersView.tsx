'use client';
import React, { useState } from 'react';
import OffersTable from '../OffersTable';
import { Offer, OfferStatus } from '../types/offers';
import { mockOffers } from '@llh/_shared/_utils/data';

// Mock data

export default function OffersView() {
    const [activeTab, setActiveTab] = useState<OfferStatus>('requests');

    const handleSearch = (query: string) => {
        console.log('Search query:', query);
    };

    return (
        <div className="p-6">
            <OffersTable
                offers={mockOffers}
                activeTab={activeTab}
                onTabChange={setActiveTab}
                onSearch={handleSearch}
                itemsPerPage={10}
            />
        </div>
    );
}
