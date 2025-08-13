import { ChangePasswordRequestType } from "./auth.d";
import { api } from "@llh/_shared/api/app.api";
import {
  AuthResponseType,
  ForgotPasswordRequestType,
  SignInRequestType,
  UpdatePasswordRequestType,
} from "./auth";
import { AUTH_ADMIN, POST, PUT } from "@llh/_shared/constant";

export const authApi = api?.injectEndpoints({
  endpoints: (builder) => ({
    signIn: builder.mutation<AuthResponseType, SignInRequestType>({
      query: ({ payload }) => {
        return {
          url: AUTH_ADMIN.signInUrl,
          method: POST,
          body: payload,
        };
      },
    }),
    updateUser: builder.mutation<AuthResponseType, any>({
      query: ({ payload }) => {
        return {
          url: AUTH_ADMIN.user,
          method: PUT,
          body: payload,
        };
      },
      async onQueryStarted() {},
    }),
    forgotPassword: builder.mutation<
      AuthResponseType,
      ForgotPasswordRequestType
    >({
      query: ({ payload }) => {
        return {
          url: AUTH_ADMIN.forgotPasswordUrl,
          method: POST,
          body: payload,
        };
      },
    }),
    updatePassword: builder.mutation<
      AuthResponseType,
      UpdatePasswordRequestType
    >({
      query: ({ payload }) => {
        return {
          url: AUTH_ADMIN.resetPasswordUrl,
          method: POST,
          body: payload,
        };
      },
    }),
    changePassword: builder.mutation<
      AuthResponseType,
      ChangePasswordRequestType
    >({
      query: ({ payload }) => {
        return {
          url: AUTH_ADMIN.changePasswordUrl,
          method: POST,
          body: payload,
        };
      },
    }),
  }),
});

export const {
  useSignInMutation,
  useForgotPasswordMutation,
  useUpdatePasswordMutation,
  useChangePasswordMutation,
  useUpdateUserMutation,
} = authApi;
