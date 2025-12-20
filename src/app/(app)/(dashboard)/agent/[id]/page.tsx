'use client';
import Header from '@llh/components/general/_component/header';
import React from 'react';
import ContentBody from '../../body';
import { Card, CardHeader, CardTitle, CardContent } from '@packages/ui';
import ViewAgent from '@llh/components/agent/viewAgent';
import NoOfInvestors from '@llh/components/agent/viewAgent/noOfInvestors';
import TotalTransactionValue from '@llh/components/agent/viewAgent/totalTransactionValue';
import TotalCommission from '@llh/components/agent/viewAgent/totalCommissionValue';
import { useFindAllAgentsQuery } from '@llh/services/agent';
import { useFindAllInvestorsQuery } from '@llh/services/investor';
import { useFindAllTransactionsQuery } from '@llh/services/transaction';
import { useParams } from 'next/navigation';
import CustomLoader from '@llh/components/general/_component/Loader';
import { useAppSelector } from '@llh/redux/store';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { useTour } from '@reactour/tour';
import { Copy } from 'lucide-react';
import { useQuery } from 'react-query';
import { getAgentOnboardingByAgentId } from '@llh/queries/agentOnboarding';

const Admin = (): React.JSX.Element => {
    const params = useParams();
    const agentId = params.id as string;
    const { auth } = useAppSelector((state) => state);
    const roleName = (auth?.authData?.roleData?.name || '').toLowerCase();
    const isAgent = roleName.includes('agent');
    const isSelf = isAgent && auth?.authData?.id === agentId;
    const [selfAgent, setSelfAgent] = useState<any | null>(null);
    const [selfLoading, setSelfLoading] = useState<boolean>(false);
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
        limit: 1000 // Increase limit significantly to get all agents
    });

    // Filter on frontend to find the specific agent by ID or agentCode
    const agent = isSelf
        ? selfAgent
        : agentsData?.data?.edges?.find((agent) => agent.id === agentId || agent.agentCode === agentId);

    // Fetch onboarding data to get company name
    const { data: onboardingData } = useQuery(
        ['agentOnboarding', agent?.id],
        () => getAgentOnboardingByAgentId(agent?.id || ''),
        {
            enabled: !!agent?.id,
            staleTime: 5 * 60 * 1000, // Cache for 5 minutes
        }
    );

    // Fetch investors for this specific agent
    const { data: investorsData } = useFindAllInvestorsQuery({
        limit: 1000 // Get all investors to filter on frontend
    });

    // Filter investors by the current agent ID or agent code
    // Check both investor.agent (ID) and investor.agentCodefk (agent code)
    const filteredInvestors =
        investorsData?.data?.edges?.filter(
            (investor) => investor.agent === agent?.id || investor.agentCodefk === agent?.agentCode
        ) || [];

    // Special case: If the agent is also an investor, include their own investor record
    // This handles cases where an agent has transactions as an investor
    const agentAsInvestor = investorsData?.data?.edges?.find(
        (investor) =>
            investor.firstName === agent?.firstName &&
            investor.lastName === agent?.lastName &&
            investor.email === agent?.email
    );

    if (agentAsInvestor && !filteredInvestors.find((inv) => inv.id === agentAsInvestor.id)) {
        filteredInvestors.push(agentAsInvestor);
    }

    // Get investor IDs for the current agent (for transaction filtering)
    const agentInvestorIds = filteredInvestors.map((investor) => investor.id);

    // Get investor count from filtered data (for consistency with investors tab)
    // Fallback to backend-calculated count if frontend filtering fails
    const investorCount = filteredInvestors.length > 0 ? filteredInvestors.length : agent?.noOfInvestors || 0;

    // Calculate total transaction value from filtered transactions
    // We need to fetch transactions to calculate the sum
    const { data: transactionsData } = useFindAllTransactionsQuery({
        limit: 1000 // Get all transactions to calculate total
    });

    // Filter transactions by investors that belong to the current agent
    const filteredTransactions =
        transactionsData?.data?.edges?.filter((transaction) => agentInvestorIds.includes(transaction.investorId)) || [];

    // Only show filtered transactions for this agent
    const displayTransactions = filteredTransactions;

    // Calculate total transaction amount from filtered transactions
    const totalTransactionValue = filteredTransactions.reduce((sum, transaction) => {
        return sum + (parseFloat(transaction.amount) || 0);
    }, 0);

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
                    <Card>
                        <CardContent className="p-6">
                            <p>Agent with ID/Code {agentId} not found.</p>
                        </CardContent>
                    </Card>
                </ContentBody>
            </div>
        );
    }

    // Use company name from onboarding data, fallback to agent full name, and include agent code
    const companyOrName = onboardingData?.companyName || `${agent.firstName} ${agent.lastName || ''}`.trim();
    const agentTitle = agent.agentCode ? `${companyOrName} - ${agent.agentCode}` : companyOrName;

    const referralLink = agent.agentCode
        ? `https://monkfish-app-27ebq.ondigitalocean.app/auth/signup?ref=${agent.agentCode}`
        : null;

    const handleCopyReferralLink = () => {
        console.log({ referralLink, cd: agent.agentCode });
        if (referralLink) {
            navigator.clipboard
                .writeText(referralLink)
                .then(() => {
                    toast.success('Referral link copied to clipboard!');
                })
                .catch((e) => {
                    console.log(e);
                    toast.error('Failed to copy link');
                });
        }
    };

    return (
        <div className="w-full ">
            <Header
                hasBack={!isSelf}
                title={agentTitle}
                subTitle={
                    <p className="text-sm">
                        Accepted terms and condition on {new Date(agent?.createdAt || '').toLocaleDateString()}
                    </p>
                }
                extraTitle={
                    <div className="w-full md:w-auto">
                        <div className="flex items-center gap-2 mt-2">
                            <div className="flex-1 bg-gray-50 border border-gray-200 rounded-lg p-2 md:p-3">
                                <p className="text-xs md:text-sm text-gray-700 break-all">{referralLink}</p>
                            </div>
                            <div className="cursor-pointer flex-shrink-0" onClick={() => handleCopyReferralLink()}>
                                <Copy className="w-4 h-4 md:w-5 md:h-5" />
                            </div>
                        </div>
                    </div>
                }
            />
            <ContentBody>
                <section className="my-4 md:my-7">
                    <div className="flex flex-col md:flex-row border gap-3 md:gap-[16px] border-gray-100 rounded-xl">
                        <Card className="w-full">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-[16px] font-black">Investors</CardTitle>
                            </CardHeader>
                            <NoOfInvestors agent={agent} investorCount={investorCount} />
                        </Card>
                        <Card className="w-full">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-[16px]  font-black">Total Transaction Value </CardTitle>
                            </CardHeader>
                            <TotalTransactionValue agent={agent} totalTransactionValue={totalTransactionValue} />
                        </Card>
                        <Card className="w-full">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-[16px]  font-black">Total Commission Value</CardTitle>
                            </CardHeader>
                            <TotalCommission agent={agent} />
                        </Card>
                    </div>
                </section>
                {isAgent && (
                    <div className="w-full mt-8">
                        <div className="rounded-lg overflow-hidden border border-gray-200">
                            <iframe
                                src={
                                    (() => {
                                        const investorAppUrl = process.env.NEXT_PUBLIC_INVESTOR_APP_URL || 'http://localhost:3000';
                                        const token = typeof window !== 'undefined' ? (localStorage.getItem('llh-tk') || '') : '';
                                        const url = new URL('/home', investorAppUrl);
                                        url.searchParams.set('agent', 'true');
                                        url.searchParams.set('token', token);
                                        return url.toString();
                                    })()
                                }
                                title="Investor Home"
                                className="w-full min-h-[700px]"
                                sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-top-navigation"
                            />
                        </div>
                    </div>
                )}
                {!isAgent && (
                    <ViewAgent
                        agent={agent}
                        agentInvestorIds={agentInvestorIds}
                        displayTransactions={displayTransactions}
                    />
                )}
            </ContentBody>
        </div>
    );
};

export default Admin;
