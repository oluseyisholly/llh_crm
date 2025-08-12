import { ChangePasswordRequestType } from "./auth.d";
import { api } from "@llh/_shared/api/app.api";
import {
  AuthResponseType,
  ForgotPasswordRequestType,
  SignInRequestType,
  SignUpRequestType,
  UpdatePasswordRequestType,
} from "./auth";
import { AUTH, POST, PUT } from "@llh/_shared/constant";

export const authApi = api?.injectEndpoints({
  endpoints: (builder) => ({
    signIn: builder.mutation<AuthResponseType, SignInRequestType>({
      query: ({ payload }) => {
        return {
          url: AUTH.signInUrl,
          method: POST,
          body: payload,
        };
      },
      async onQueryStarted() {
        try {
          // todo dispatch to go get current logged user
        } catch (_) {}
      },
    }),
    signUp: builder.mutation<AuthResponseType, SignUpRequestType>({
      query: ({ payload }) => {
        return {
          url: AUTH.signUpUrl,
          method: POST,
          body: payload,
        };
      },
      async onQueryStarted() {},
    }),
    updateUser: builder.mutation<AuthResponseType, SignUpRequestType>({
      query: ({ payload }) => {
        return {
          url: AUTH.user,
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
          url: AUTH.forgotPasswordUrl,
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
          url: AUTH.updatePasswordUrl,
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
          url: AUTH.changePasswordUrl,
          method: POST,
          body: payload,
        };
      },
    }),
  }),
});

export const {
  useSignUpMutation,
  useSignInMutation,
  useSocialMutation,
  useVerifyEmailMutation,
  useSendVerificationMutation,
  useForgotPasswordMutation,
  useUpdatePasswordMutation,
  useChangePasswordMutation,
  useUpdateUserMutation,
} = authApi;
