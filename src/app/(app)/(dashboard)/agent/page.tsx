'use client';

import AgentCardedTable from '@llh/components/agent/cardedTable';
import { useFindAllAgentsQuery } from '@llh/services/agent';
import { useAppSelector } from '@llh/redux/store';
import Cookies from 'js-cookie';
import { AUTH_TOKEN_KEY } from '@llh/_shared/constant';

export default function Page() {
    // Check authentication state
    const { sessionToken, authData } = useAppSelector((state) => state.auth);
    const cookieToken = Cookies.get(AUTH_TOKEN_KEY);
    
    // Fetch agents data with limit=10
    const { data: agentsData, isLoading, error } = useFindAllAgentsQuery({
        limit: 10
    });

    // Log authentication and data to console for debugging
    console.log('Authentication Debug:', {
        sessionToken,
        cookieToken,
        authData,
        hasToken: !!(sessionToken || cookieToken)
    });
    
    console.log('Agents Data:', {
        isLoading,
        error,
        data: agentsData,
        totalCount: agentsData?.totalCount,
        agents: agentsData?.edges
    });

    return (
        <div className="w-full px-[5px] lg:px-[70px] py-5">
            <section className="flex items-center justify-between pb-[80px]">
                <h1 className="text-2xl font-semibold">Agents</h1>
            </section>

            <section>
                <AgentCardedTable />
            </section>
        </div>
    );
}
