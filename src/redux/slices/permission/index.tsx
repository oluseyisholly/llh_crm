// slices/plotForm.ts
import { Permissions } from '@llh/_shared/namespace/role';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Extend the state to include lastQueryParams

const initialState: Permissions[] = [];

export const permissionSlice = createSlice({
    name: 'permission',
    initialState,
    reducers: {
        setPermissionDetails: (state, action: PayloadAction<Permissions[]>) => {
            return action.payload;
        }

        // reset: (state) => {
        //     Object.assign(state, initialState);
        // }
    }
});

// Export all actions
export const { setPermissionDetails } = permissionSlice.actions;

export default permissionSlice.reducer;
