// slices/plotForm.ts
import { RoleRequest } from '@llh/_shared/namespace/role';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Extend the state to include lastQueryParams

const initialState: RoleRequest = {
    description: '',
    name: '',
    permission: []
};

export const roleSlice = createSlice({
    name: 'role',
    initialState,
    reducers: {
        setRoleDetails: (state, action: PayloadAction<RoleRequest>) => {
            Object.assign(state, action.payload);
        },

        reset: (state) => {
            Object.assign(state, initialState);
        }
    }
});

// Export all actions
export const { setRoleDetails, reset } = roleSlice.actions;

export default roleSlice.reducer;
