import { plotQueryArgs, QueryArgs } from '@llh/_shared/namespace';
import { RootState } from '@llh/redux/store';
import { getAllDistricts } from '@llh/services';
import { findAllInvestors, getInvestor } from '@llh/services/investor';
import { createSelector } from '@reduxjs/toolkit';

export const selectInvestor = (state: RootState, params: { id: string } & QueryArgs) => {
    return getInvestor.select(params as any)(state);
};

export const selectFindAllInvestors = (state: RootState, params: QueryArgs | plotQueryArgs) => {
    return findAllInvestors.select(params)(state);
};
export const selectFindAllDistricts = (state: RootState, params: plotQueryArgs) => {
    return getAllDistricts.select(params)(state);
};

export const selectFindAllWorkspaceData = createSelector(selectFindAllInvestors, ({ data }) => data);
export const selectInvestorData = createSelector(selectInvestor, ({ data }) => data?.data);
export const selectFindAllDistrictsData = createSelector(selectFindAllDistricts, ({ data }) => data);
