import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AppCookie } from '@llh/_shared/helpers';
import { authApi } from '@llh/services/auth';
import { Dict } from '@llh/types/types';
import { getLastLoggedInTime } from '@llh/utils';

type InitialStateType = {
    authData: null | Dict;
    sessionToken: string | null;
    isAdmin: boolean;
    isOwner: boolean;
    lastLoggedIn?: string;
};

export const initialState = {
    authData: null,
    sessionToken: null,
    isAdmin: false,
    isOwner: false,
    lastLoggedIn: getLastLoggedInTime()
} as InitialStateType;

const AUTH_KEY = 'auth';

export const authSlice = createSlice({
    name: AUTH_KEY,
    initialState,
    reducers: {
        isOwner: (_, action) => {
            return {
                ...initialState,
                isOwner: action.payload
            };
        },
        logout: () => {
            AppCookie({ allowDelete: true });
            return initialState;
        },
        setLastLoggedInTime: (state, action: PayloadAction<string>) => {
            state.lastLoggedIn = action.payload;
        }
    },

    extraReducers: (builder) => {
        builder.addMatcher(authApi.endpoints.signIn.matchFulfilled, (_, action: any) => {
            return {
                ...initialState,
                authData: action.payload.data,
                sessionToken: action.payload.meta.token
            };
        });
    }
});

export const { logout, isOwner, setLastLoggedInTime } = authSlice.actions;

export default authSlice.reducer;
