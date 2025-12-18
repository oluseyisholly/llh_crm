import { instance, next } from './base';

export const updateAdmin = async (id: string, values: any) => {
    const { data } = await instance().put(`/admins/${id}`, values).catch(next);
    return data?.data;
};



























