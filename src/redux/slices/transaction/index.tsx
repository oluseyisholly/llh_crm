// slices/plotForm.ts
import { TransactionNameSpace } from '@llh/_shared/namespace/transaction';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Extend the state to include lastQueryParams

const initialState: TransactionNameSpace.TransactionTypes = {
    trxId: '',
    subDistrictId: '',
    investorId: '',
    amount: 0,
    trxStatus: '',
    paymentStatus: '',
    paymentMethod: '',
    hasFullyPaid: false,
    meta: null,
    investor: null,
    subDistrict: null
};

export const transactionSlice = createSlice({
    name: 'transactions',
    initialState,
    reducers: {
        setTransactionDetails: (state, action: PayloadAction<TransactionNameSpace.TransactionTypes>) => {
            console.log('Action payload:', action.payload);
            Object.assign(state, action.payload);
        },

        reset: (state) => {
            state = initialState;
        }
    }
});

// Export all actions
export const { setTransactionDetails, reset } = transactionSlice.actions;

export default transactionSlice.reducer;
