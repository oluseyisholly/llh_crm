import { FetchArgs, fetchBaseQuery, BaseQueryApi } from '@reduxjs/toolkit/query';
import { AppCookie } from '../helpers';
import { RootState } from '@llh/redux/store';
import qs from 'qs';
import { Dict } from '@llh/types/types';

const baseQuery = (baseUrl: string) =>
    fetchBaseQuery({
        baseUrl,
        prepareHeaders: (headers, { getState }) => {
            const token = (getState() as RootState).auth.sessionToken;
            
            // Fallback: try to get token from localStorage if not in Redux
            const fallbackToken = typeof window !== 'undefined' ? localStorage.getItem('llh-tk') : null;
            const finalToken = token || fallbackToken;
            
            console.log('Base Query Debug:', {
                reduxToken: !!token,
                localStorageToken: !!fallbackToken,
                finalToken: !!finalToken,
                token: finalToken ? `${finalToken.substring(0, 10)}...` : 'none',
                apiKey: process.env.NEXT_PUBLIC_API_KEY ? 'present' : 'missing'
            });
            
            // Always set Authorization header if token exists
            if (finalToken) {
                headers.set('Authorization', `Bearer ${finalToken}`);
                console.log('Authorization header set:', `Bearer ${finalToken.substring(0, 10)}...`);
            } else {
                console.log('No token found anywhere - Authorization header NOT set');
            }
            
            // Set API key header
            if (process.env.NEXT_PUBLIC_API_KEY) {
                headers.set('X-API-KEY', process.env.NEXT_PUBLIC_API_KEY);
                console.log('X-API-KEY header set');
            }
            
            // Log all headers being sent
            console.log('Headers being sent:', Object.fromEntries(headers.entries()));
            
            return headers;
        },
        paramsSerializer: (params) =>
            qs.stringify(params, {
                encode: false,
                arrayFormat: 'brackets'
            })
    });

export const baseQueryWithResponse =
    (baseUrl: string) => async (args: FetchArgs, api: BaseQueryApi, extraOptions: Dict) => {
        console.log('Base Query Args:', {
            url: args.url,
            method: args.method || 'GET',
            params: args.params,
            fullUrl: `${baseUrl}/${args.url}`
        });
        
        const { data, error } = await baseQuery(baseUrl)(args, api, extraOptions);
        const { meta, data: authData } = (data as any) || {};
        const token = meta?.token;
        if (error) {
            return { error: { status: error?.status, data: error?.data } };
        }
        if (token) AppCookie({ cookie: token, userRole: authData?.role });
        return { data };
    };
