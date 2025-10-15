import { instance, next } from './base';

export const createOrUpdateAgentOnboarding = async (values: any) => {
    const { data } = await instance().post('/agent-onboarding', values).catch(next);
    return data?.data;
};

export const getAgentOnboarding = async () => {
    const { data } = await instance().get('/agent-onboarding').catch(next);
    return data?.data;
};

export const getAgentOnboardingByAgentId = async (agentId: string) => {
    const { data } = await instance()
        .get(`/agent-onboarding`, { params: { agentId } })
        .catch(next);
    return data?.data;
};





