// slices/plotForm.ts
import { AdminTypes } from '@llh/_shared/namespace/admin';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Extend the state to include lastQueryParams

const initialState: AdminTypes = {
    firstName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
    roleId: '',
    id: '',
    password: '',
    gender: ''
};

export const adminSlice = createSlice({
    name: 'admin',
    initialState,
    reducers: {
        setadminDetails: (state, action: PayloadAction<AdminTypes>) => {
            Object.assign(state, action.payload);
        },

        reset: (state) => {
            Object.assign(state, initialState);
        }
    }
});

// Export all actions
export const { setadminDetails, reset } = adminSlice.actions;

export default adminSlice.reducer;
