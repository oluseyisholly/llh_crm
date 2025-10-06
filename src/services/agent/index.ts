import { api } from '@llh/_shared/api/app.api';
import { ADMIN_URLS, GET } from '@llh/_shared/constant';
import { ApiArrayPagination, QueryArgs } from '@llh/_shared/namespace';
import { FetchArgs } from '@reduxjs/toolkit/query';
import { agentTag } from '../tags';
import { AgentTypes } from '@llh/_shared/namespace/agents';

const { AGENT } = ADMIN_URLS;

export const agentApi = api.injectEndpoints({
    endpoints: (builder) => ({
        findAllAgents: builder.query<any, QueryArgs>({
            query: (params: QueryArgs) => {
                const url = AGENT.index;
                console.log('Agent Service Debug:', {
                    AGENT_INDEX: AGENT.index,
                    url: url,
                    params: params,
                    fullUrl: `${process.env.NEXT_PUBLIC_API_BASE_URL}/${url}?limit=${params.limit}`
                });
                return {
                    url: url,
                    params
                } as unknown as FetchArgs;
            },
            transformResponse: (response: any) => {
                // Filter to show only agents using roleData.name
                if (response?.data?.edges) {
                    const filteredEdges = response.data.edges.filter((admin: any) => 
                        admin.roleData?.name === 'Agent'
                    );
                    return {
                        ...response,
                        data: {
                            ...response.data,
                            edges: filteredEdges,
                            totalCount: filteredEdges.length
                        }
                    };
                }
                return response;
            },
            providesTags: [agentTag]
        }),
        getSingleAgent: builder.query<{ data: AgentTypes }, { id: string }>({
            query: ({ id }) => ({
                url: `admins/${id}`,
                method: GET
            }),
            providesTags: [agentTag]
        })
    })
});

export const {
    useFindAllAgentsQuery,
    useLazyFindAllAgentsQuery,
    useGetSingleAgentQuery,
    useLazyGetSingleAgentQuery,
    endpoints: { findAllAgents, getSingleAgent }
} = agentApi;
