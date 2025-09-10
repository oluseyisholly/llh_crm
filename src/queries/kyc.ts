import { instance, next } from './base';

export const manageKYC = async (values: { status: string; id?: string, declineReason?: string }) => {
    const id = values.id;
    delete values.id;
    const { data } = await instance().post('/kyc', values, { params: { id } }).catch(next);
    return data?.data;
};

export const getKYC = async (id: string) => {
    const { data } = await instance().get('/kyc', { params: { id } }).catch(next);
    return data?.data;
};
