'use client';

import TabNavigation from '@llh/components/general/_component/TabNavigation';
import { useState } from 'react';
import AgentKYC from './kyc';
import AgentProfile from './profile';
import { AgentTypes } from '@llh/_shared/namespace/agents';
import { useAppSelector } from '@llh/redux/store';

interface ViewAgentProps {
    agent?: AgentTypes;
    agentInvestorIds?: string[];
    displayTransactions?: any[];
}

export default function ViewAgent({ agent }: ViewAgentProps) {
    const [activeTab, setActiveTab] = useState('Profile');
    
    // Check if current user is an admin (not viewing their own profile as an agent)
    const { auth } = useAppSelector((state) => state);
    const currentUser = auth.authData;
    const isAdmin = currentUser?.id !== agent?.id; // If viewing another agent, user is admin

    const renderActiveView = () => {
        switch (activeTab) {
            case 'Profile':
                return <AgentProfile agent={agent} />;
            case 'KYC':
                return <AgentKYC agent={agent} />;
            default:
                return <AgentProfile agent={agent} />;
        }
    };

    // For admins viewing agents: Profile and KYC tabs only
    const tabs = ['Profile', 'KYC'];

    return (
        <div className="w-full mx-auto py-8">
            <TabNavigation
                activeTab={activeTab}
                onTabChange={setActiveTab}
                tabs={tabs}
            />

            {renderActiveView()}
        </div>
    );
}
