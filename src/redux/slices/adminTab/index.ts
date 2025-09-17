// slices/plotForm.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Extend the state to include lastQueryParams

const initialState = {
    activeTab: 'employee'
};

export const adminTabSlice = createSlice({
    name: 'adminTab',
    initialState,
    reducers: {
        setadminTabValue: (state, action: PayloadAction<any>) => {
            Object.assign(state, action.payload);
        },

        reset: (state) => {
            Object.assign(state, initialState);
        }
    }
});

// Export all actions
export const { setadminTabValue, reset } = adminTabSlice.actions;

export default adminTabSlice.reducer;
