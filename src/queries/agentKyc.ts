import { instance, next } from './base';

export const createOrUpdateAgentKyc = async (values: any) => {
    const { data } = await instance().post('/agent-kyc', values).catch(next);
    return data?.data;
};

export const getAgentKyc = async () => {
    const { data } = await instance().get('/agent-kyc').catch(next);
    return data?.data;
};
















