'use client';
import Header from '@llh/components/general/_component/header';
import React, { useEffect, useState } from 'react';
import ContentBody from '../../../body';
import InvestorCardedTable from '@llh/components/agent/viewAgent/table/investors/card';
import TransactionCardedTable from '@llh/components/agent/viewAgent/table/transaction/card';
import CommissionCardedTable from '@llh/components/agent/viewAgent/table/comimssion/card';
import TabNavigation from '@llh/components/general/_component/TabNavigation';
import { useFindAllAgentsQuery } from '@llh/services/agent';
import { useFindAllInvestorsQuery } from '@llh/services/investor';
import { useFindAllTransactionsQuery } from '@llh/services/transaction';
import { useParams } from 'next/navigation';
import CustomLoader from '@llh/components/general/_component/Loader';
import { useAppSelector } from '@llh/redux/store';
import { useTour } from '@reactour/tour';

const InvestorsPage = (): React.JSX.Element => {
    const params = useParams();
    const agentId = params.id as string;
    const { auth } = useAppSelector((state) => state);
    const roleName = (auth?.authData?.roleData?.name || '').toLowerCase();
    const isAgent = roleName.includes('agent');
    const isSelf = isAgent && auth?.authData?.id === agentId;
    const [selfAgent, setSelfAgent] = useState<any | null>(null);
    const [selfLoading, setSelfLoading] = useState<boolean>(false);
    const [activeTab, setActiveTab] = useState<string>('Investors');
    const { setIsOpen: setIsTourOpen } = useTour();

    // If the viewer is an agent viewing their own page, fetch their profile directly
    useEffect(() => {
        const loadSelf = async () => {
            if (!isSelf) return;
            setSelfLoading(true);
            try {
                const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
                const token = typeof window !== 'undefined' ? localStorage.getItem('llh-tk') : null;
                const res = await fetch(`${apiBaseUrl}/admins/${agentId}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                const json = await res.json();
                setSelfAgent(json?.data || null);
            } catch {
                setSelfAgent(null);
            } finally {
                setSelfLoading(false);
            }
        };
        loadSelf();
    }, [isSelf, agentId]);

    // Tour guard - check if user has seen the tour (only for new users)
    useEffect(() => {
        // Only show tour if user is newly signed up
        const isNewUser = localStorage.getItem('isNewUser') === 'true';
        const hasSeenTour = localStorage.getItem('seen-tour');

        // If user has already seen tour, don't show it again
        if (hasSeenTour) return;

        // Only show tour for new users
        if (isNewUser) {
            const timer = setTimeout(() => {
                setIsTourOpen(true);
                // Mark tour as seen and remove new user flag
                localStorage.setItem('seen-tour', 'true');
                localStorage.removeItem('isNewUser');
            }, 500);

            return () => clearTimeout(timer);
        }
    }, [setIsTourOpen]);

    // Fetch all agents data (no filtering on backend)
    const {
        data: agentsData,
        isLoading,
        error
    } = useFindAllAgentsQuery({
        limit: 1000
    });

    // Filter on frontend to find the specific agent by ID or agentCode
    const agent = isSelf
        ? selfAgent
        : agentsData?.data?.edges?.find((agent) => agent.id === agentId || agent.agentCode === agentId);

    // Fetch investors for this specific agent
    const { data: investorsData } = useFindAllInvestorsQuery({
        limit: 1000
    });

    // Filter investors by the current agent ID or agent code
    const filteredInvestors =
        investorsData?.data?.edges?.filter(
            (investor) => investor.agent === agent?.id || investor.agentCodefk === agent?.agentCode
        ) || [];

    // Get investor IDs for the current agent (for transaction filtering)
    const agentInvestorIds = filteredInvestors.map((investor) => investor.id);

    // Fetch transactions
    const { data: transactionsData } = useFindAllTransactionsQuery({
        limit: 1000
    });

    // Filter transactions by investors that belong to the current agent
    const filteredTransactions =
        transactionsData?.data?.edges?.filter((transaction) => agentInvestorIds.includes(transaction.investorId)) || [];

    const displayTransactions = filteredTransactions;

    if ((isSelf && selfLoading) || (!isSelf && isLoading)) {
        return (
            <div className="w-full">
                <Header hasBack={true} title="Loading..." />
                <ContentBody>
                    <CustomLoader />
                </ContentBody>
            </div>
        );
    }

    if ((!isSelf && (error || !agent)) || (isSelf && !agent)) {
        return (
            <div className="w-full">
                <Header hasBack={true} title="Agent Not Found" />
                <ContentBody>
                    <p>Agent with ID/Code {agentId} not found.</p>
                </ContentBody>
            </div>
        );
    }

    const agentTitle = `${agent.firstName} - ${agent.lastName || ''} ${agent.agentCode || ''}`.trim();

    const renderActiveView = () => {
        switch (activeTab) {
            case 'Investors':
                return <InvestorCardedTable agent={agent} />;
            case 'Transactions':
                return <TransactionCardedTable agent={agent} agentInvestorIds={agentInvestorIds} displayTransactions={displayTransactions} />;
            case 'Commissions':
                return <CommissionCardedTable data={displayTransactions} />;
            default:
                return <InvestorCardedTable agent={agent} />;
        }
    };

    return (
        <div className="w-full">
            <Header
                hasBack={true}
                title="Investors"
            />
            <ContentBody>
                <div className="w-full mx-auto py-8">
                    <TabNavigation
                        activeTab={activeTab}
                        onTabChange={setActiveTab}
                        tabs={['Investors', 'Transactions', 'Commissions']}
                    />
                    {renderActiveView()}
                </div>
            </ContentBody>
        </div>
    );
};

export default InvestorsPage;

