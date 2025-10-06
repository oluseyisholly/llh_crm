import { instance, next } from './base';

export const getRoleById = async (id: string) => {
    const { data } = await instance().get(`/roles/${id}`).catch(next);
    return data?.data;
};

export const getAllRoles = async () => {
    const { data } = await instance().get('/roles').catch(next);
    return data?.data;
};


