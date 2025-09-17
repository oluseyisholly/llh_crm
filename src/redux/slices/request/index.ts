// slices/plotForm.ts
import { RequestsType } from '@llh/_shared/namespace/request';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Extend the state to include lastQueryParams

const initialState: Partial<RequestsType> = {
    description: '',
    name: '',
    status: '',
    admin: null,
    adminId: '',
    declineDescription: ''
};

export const requestSlice = createSlice({
    name: 'request',
    initialState,
    reducers: {
        setRequestDetails: (state, action: PayloadAction<RequestsType>) => {
            Object.assign(state, action.payload);
        },

        reset: (state) => {
            Object.assign(state, initialState);
        },

        // updateIsActive: (state, action: PayloadAction<boolean>) => {
        //     state.isActive = action.payload;
        // }
    }
});

// Export all actions
export const { setRequestDetails, reset } = requestSlice.actions;

export default requestSlice.reducer;
