import { ChangePasswordRequestType } from './auth.d';
import { api } from '@llh/_shared/api/app.api';
import { AuthResponseType, ForgotPasswordRequestType, SignInRequestType, UpdatePasswordRequestType } from './auth';
import { ADMIN_URLS, POST, PUT, PATCH } from '@llh/_shared/constant';
import { Dict } from '@packages/types';

const AUTH_URL = ADMIN_URLS.AUTH;

export const authApi = api?.injectEndpoints({
    endpoints: (builder) => ({
        signIn: builder.mutation<AuthResponseType, SignInRequestType>({
            query: ({ payload }) => {
                return {
                    url: AUTH_URL.signInUrl,
                    method: POST,
                    body: payload
                };
            }
        }),
        updateUser: builder.mutation<AuthResponseType, Dict>({
            query: ({ payload }) => {
                return {
                    url: AUTH_URL.user,
                    method: PUT,
                    body: payload
                };
            },
            async onQueryStarted() {}
        }),
        forgotPassword: builder.mutation<AuthResponseType, ForgotPasswordRequestType>({
            query: ({ payload }) => {
                return {
                    url: AUTH_URL.forgotPasswordUrl,
                    method: POST,
                    body: payload
                };
            }
        }),
        updatePassword: builder.mutation<AuthResponseType, UpdatePasswordRequestType>({
            query: ({ payload }) => {
                return {
                    url: AUTH_URL.resetPasswordUrl,
                    method: POST,
                    body: payload
                };
            }
        }),
        changePassword: builder.mutation<AuthResponseType, ChangePasswordRequestType>({
            query: ({ payload }) => {
                return {
                    url: AUTH_URL.changePasswordUrl,
                    method: PATCH,
                    body: payload
                };
            }
        })
    })
});

export const {
    useSignInMutation,
    useForgotPasswordMutation,
    useUpdatePasswordMutation,
    useChangePasswordMutation,
    useUpdateUserMutation
} = authApi;
