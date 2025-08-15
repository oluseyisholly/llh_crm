import { QueryArgs } from '@llh/_shared/namespace';
import { RootState } from '@llh/redux/store';
import { findAllInvestors, getInvestor } from '@llh/services/investor';
import { createSelector } from '@reduxjs/toolkit';

export const selectInvestor = (state: RootState, params: { id: string } & QueryArgs) => {
    return getInvestor.select(params as any)(state);
};

export const selectFindAllInvestors = (state: RootState, params: QueryArgs) => {
    return findAllInvestors.select(params)(state);
};

export const selectFindAllWorkspaceData = createSelector(selectFindAllInvestors, ({ data }) => data);
export const selectInvestorData = createSelector(selectInvestor, ({ data }) => data?.data);
