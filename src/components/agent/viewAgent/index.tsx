'use client';

import TabNavigation from '@llh/components/general/_component/TabNavigation';
import TransactionCardedTable from './table/transaction/card';
import InvestorCardedTable from './table/investors/card';
import CommissionCardedTable from './table/comimssion/card';
import { useState } from 'react';
import AgentProfile from './profile';
import { AgentTypes } from '@llh/_shared/namespace/agents';

interface ViewAgentProps {
    agent?: AgentTypes;
    agentInvestorIds?: string[];
    displayTransactions?: any[];
}

export default function ViewAgent({ agent, agentInvestorIds, displayTransactions }: ViewAgentProps) {
    const [activeTab, setActiveTab] = useState('Profile');
    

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
