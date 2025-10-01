import { IBlog } from '@llh/types/types';
import { instance, next } from './base';

export const createBlog = async (values: Partial<IBlog>) => {
    const { data } = await instance().post('/blogs', values).catch(next);
    return data?.data;
};

export const updateBlog = async (values: Partial<IBlog>) => {
    const id = values.id;
    delete values.id;
    const { data } = await instance().patch(`/blogs/${id}`, values).catch(next);
    return data?.data;
};

export const deleteBlogPost = async (values: Partial<IBlog>) => {
    const id = values.id;
    delete values.id;
    const { data } = await instance().delete(`/blogs/${id}`).catch(next);
    return data?.data;
};

export const fetchBlog = async (id?: string) => {
    const { data } = await instance().get('/blogs', { params: { id } }).catch(next);
    return data?.data;
};
