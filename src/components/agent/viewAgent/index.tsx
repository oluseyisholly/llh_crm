'use client';

import TabNavigation from '@llh/components/general/_component/TabNavigation';
import TransactionCardedTable from './table/transaction/card';
import InvestorCardedTable from './table/investors/card';
import CommissionCardedTable from './table/comimssion/card';
import { useState } from 'react';
import AgentProfile from './profile';
import AgentKYC from './kyc';
import { AgentTypes } from '@llh/_shared/namespace/agents';
import { useAppSelector } from '@llh/redux/store';

interface ViewAgentProps {
    agent?: AgentTypes;
    agentInvestorIds?: string[];
    displayTransactions?: any[];
}

export default function ViewAgent({ agent, agentInvestorIds, displayTransactions }: ViewAgentProps) {
    const [activeTab, setActiveTab] = useState('Profile');
    
    // Check if current user is an admin (not viewing their own profile as an agent)
    const { auth } = useAppSelector((state) => state);
    const currentUser = auth.authData;
    const isAdmin = currentUser?.id !== agent?.id; // If viewing another agent, user is admin

    const renderActiveView = () => {
        switch (activeTab) {
            case 'Profile':
                return <AgentProfile agent={agent} />;
            case 'Investors':
                return <InvestorCardedTable agent={agent} />;
            case 'Transactions':
                return <TransactionCardedTable agent={agent} agentInvestorIds={agentInvestorIds} displayTransactions={displayTransactions} />;
            case 'Commissions':
                return <CommissionCardedTable data={displayTransactions} />;
            case 'KYC':
                return <AgentKYC agent={agent} />;
            default:
                return null;
        }
    };

    // Show KYC tab only for admins
    const tabs = isAdmin 
        ? ['Profile', 'Investors', 'Transactions', 'Commissions', 'KYC']
        : ['Profile', 'Investors', 'Transactions', 'Commissions'];

    return (
        <div className="w-full mx-auto   py-8">
            <TabNavigation
                activeTab={activeTab}
                onTabChange={setActiveTab}
                tabs={tabs}
            />

            {renderActiveView()}
        </div>
    );
}
