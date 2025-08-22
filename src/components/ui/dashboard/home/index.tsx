/** @format */
'use client';
import SearchInput from '@llh/components/search-input';
import React from 'react';
import { DatePicker } from '../../../../../packages/date-picker';
import { InvestorsDashboard } from '@llh/app/(app)/(dashboard)/home/components/investor-table';

const HomePage = () => {
    return (
        <div className="w-full">
            <section className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold">Investors</h1>
                <div className="flex items-center gap-x-3">
                    <SearchInput className="" placeholder="" onChange={() => {}} value="" />
                    <DatePicker setDate={() => {}} placeholder="Date" />
                </div>
            </section>
            <InvestorsDashboard />
        </div>
    );
};

export default HomePage;
