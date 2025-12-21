import { IInvestor } from '@llh/types/types';
import { instance, next } from './base';

export const createInvestor = async (values: Partial<IInvestor>) => {
    const { data } = await instance().post('/investors', values).catch(next);
    return data?.data;
};

export const updateInvestor = async (values: Partial<IInvestor>) => {
    const id = values.id;
    delete values.id;
    const { data } = await instance().put(`/investors?id=${id}`, values).catch(next);
    return data?.data;
};

export const getInvestor = async (id: string) => {
    const { data } = await instance().get(`/investors/${id}`).catch(next);
    return data?.data;
};

export const fetchInvestor = async (
    search: string,
    filter: Record<string, string>,
    prev?: string,
    nextPage?: string
) => {
    const { data } = await instance()
        .get(`/investors`, {
            params: { ...(search && { search }), ...filter, ...(prev && { prev }), ...(nextPage && { next: nextPage }) }
        })
        .catch(next);
    const payload = data?.data;
    return {
        edges: Array.isArray(payload?.edges) ? payload.edges.filter(Boolean) : [],
        pageInfo: payload?.pageInfo ?? {
            hasNextPage: false,
            hasPreviousPage: false,
            startCursor: null,
            endCursor: null
        },
        totalCount: typeof payload?.totalCount === 'number' ? payload.totalCount : 0
    };
};
