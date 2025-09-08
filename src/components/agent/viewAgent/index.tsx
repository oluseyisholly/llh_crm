'use client';

import TabNavigation from '@llh/components/general/_component/TabNavigation';
import TransactionCardedTable from './table/transaction/card';
import InvestorCardedTable from './table/investors/card';
import CommissionCardedTable from './table/comimssion/card';
import { useState } from 'react';
import AgentProfile from './profile';

export default function ViewAgent() {
    const [activeTab, setActiveTab] = useState('Profile');

    const renderActiveView = () => {
        switch (activeTab) {
            case 'Profile':
                return <AgentProfile />;
            case 'Investors':
                return <InvestorCardedTable />;

            case 'Transactions':
                return <TransactionCardedTable />;
            case 'Commissions':
                return <CommissionCardedTable />;
            default:
                return null;
        }
    };

    return (
        <div className="w-full mx-auto   py-8">
            <TabNavigation
                activeTab={activeTab}
                onTabChange={setActiveTab}
                tabs={['Profile', 'Investors', 'Transactions', 'Commissions']}
            />

            {renderActiveView()}
        </div>
    );
}
