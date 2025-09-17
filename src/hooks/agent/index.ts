import { useFindAllAgentsQuery, useLazyFindAllAgentsQuery, useGetSingleAgentQuery } from '@llh/services/agent';
import { QueryArgs } from '@llh/_shared/namespace';

interface UseAgentProps {
    callAgents?: boolean;
    params?: QueryArgs;
}

interface UseAgentReturnType {
    // Queries
    getAgents: ReturnType<typeof useFindAllAgentsQuery>;
    getSingleAgent: ReturnType<typeof useGetSingleAgentQuery>;
    
    // Lazy queries
    lazyGetAgents: ReturnType<typeof useLazyFindAllAgentsQuery>;
    
    // Data
    agentsData: any;
    agentsLoading: boolean;
    agentsError: any;
}

export const useAgent = ({ callAgents = false, params }: UseAgentProps = {}): UseAgentReturnType => {
    const getAgents = useFindAllAgentsQuery(params || {}, {
        skip: !callAgents
    });
    
    const [lazyGetAgents] = useLazyFindAllAgentsQuery();
    
    const getSingleAgent = useGetSingleAgentQuery({ id: '' }, {
        skip: true // Skip by default, will be triggered manually
    });

    return {
        getAgents,
        getSingleAgent,
        lazyGetAgents,
        agentsData: getAgents.data,
        agentsLoading: getAgents.isLoading,
        agentsError: getAgents.error
    };
};
