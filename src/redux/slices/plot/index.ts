// slices/plotForm.ts
import { ApiArrayResponse, ApiSingleResponse } from '@llh/_shared/namespace';
import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Extend the state to include lastQueryParams
type PlotFormState = {
    formData: PlotNameSpace.Plot;
    lastResponse: ApiSingleResponse<PlotNameSpace.Plot> | null;
};

const initialState: PlotFormState = {
    formData: {
        phase: '',
        density: '',
        completionDate: '',
        constructionStartDate: '',
        description: '',
        district: '',
        images: [],
        landPreference: '',
        landUse: '',
        numberOfPlots: 0,
        pricePerPlot: 0,
        reclaimationStartDate: '',
        sizeSqm: 0,
        status: '',
        paymentTerms: [],
        offerDocuments: [],
        publicDocuments: []
    },
    lastResponse: null // Initialize as null
};

export const plotFormSlice = createSlice({
    name: 'plotForm',
    initialState,
    reducers: {
        updateFormData: (state, action: PayloadAction<Partial<PlotNameSpace.Plot>>) => {
            state.formData = { ...state.formData, ...action.payload };
        },
        setLastQueryResponse: (state, action: PayloadAction<ApiSingleResponse<PlotNameSpace.Plot>>) => {
            state.lastResponse = action.payload;
        },
        clearLastQueryResponse: (state) => {
            state.lastResponse = null;
        },
        resetForm: (state) => {
            state.formData = initialState.formData;
            //   state.lastQueryParams = null; // Optionally reset query params too
        }
    }
});

// Export all actions
export const { updateFormData, setLastQueryResponse, clearLastQueryResponse, resetForm } = plotFormSlice.actions;

export default plotFormSlice.reducer;
