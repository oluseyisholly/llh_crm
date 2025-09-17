// slices/plotForm.ts
import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import { Offer } from '@llh/components/general/_component/types/offers';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Extend the state to include lastQueryParams
type PlotFormState = {
    formData: PlotNameSpace.Plot;
    lastResponse: PlotNameSpace.ISubDistrict | null;
    subDistrictForm: PlotNameSpace.ISubDistrict | null;
    districtForm: PlotNameSpace.IDistrict | null;
    offerResponse: Offer | null;
    districtId?: string;
    subDistrictId?: string;
    offerId?: string;
    plotId?: string;
    activeTab: string;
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
    lastResponse: null, // Initialize as null
    offerResponse: null, // Initialize as null
    districtForm: null,
    districtId: '',
    subDistrictId: '',
    offerId: '',
    plotId: '',
    activeTab: 'Inventory',
    subDistrictForm: null
};

export const plotFormSlice = createSlice({
    name: 'plotForm',
    initialState,
    reducers: {
        updateFormData: (state, action: PayloadAction<Partial<PlotNameSpace.Plot>>) => {
            state.formData = { ...state.formData, ...action.payload };
        },
        setLastQueryResponse: (state, action: PayloadAction<PlotNameSpace.ISubDistrict>) => {
            state.lastResponse = action.payload;
        },
        updateLastResponse: (state, action: PayloadAction<PlotNameSpace.ISubDistrict>) => {
            state.lastResponse = {
                ...state.lastResponse, // keep previous values if not overwritten
                ...action.payload // update with new values
            };
        },
        setDistrictForm: (state, action: PayloadAction<PlotNameSpace.IDistrict>) => {
            state.districtForm = action.payload;
        },
        updateDistrictForm: (state, action: PayloadAction<PlotNameSpace.IDistrict>) => {
            state.districtForm = {
                ...state.districtForm, // keep previous values if not overwritten
                ...action.payload // update with new values
            };
        },
        setSubDistrictForm: (state, action: PayloadAction<PlotNameSpace.ISubDistrict>) => {
            state.subDistrictForm = action.payload;
        },
        updateSubDistrictForm: (state, action: PayloadAction<PlotNameSpace.ISubDistrict>) => {
            state.subDistrictForm = {
                ...state.subDistrictForm, // keep previous values if not overwritten
                ...action.payload // update with new values
            };
        },
        setOfferResponse: (state, action: PayloadAction<Offer>) => {
            state.offerResponse = action.payload;
        },
        updateOffer: (state, action: PayloadAction<Offer>) => {
            state.offerResponse = {
                ...state.offerResponse, // keep previous values if not overwritten
                ...action.payload // update with new values
            };
        },
        clearLastQueryResponse: (state) => {
            state.lastResponse = null;
        },
        clearOfferResponse: (state) => {
            state.offerResponse = null;
        },
        clearDistrictForm: (state) => {
            state.districtForm = null;
        },
        clearSubDistrictForm: (state) => {
            state.subDistrictForm = null;
        },
        resetForm: (state) => {
            state.formData = initialState.formData;
            //   state.lastQueryParams = null; // Optionally reset query params too
        },
        setIDs: (
            state,
            action: PayloadAction<{ districtId?: string; subDistrictId?: string; offerId?: string; plotId?: string }>
        ) => {
            state.districtId = action.payload.districtId;
            state.subDistrictId = action.payload.subDistrictId;
            state.offerId = action.payload.offerId;
            state.plotId = action.payload.plotId;
        },
        setActiveTab: (state, action: PayloadAction<string>) => {
            state.activeTab = action.payload;
        }
    }
});

// Export all actions
export const {
    updateFormData,
    updateLastResponse,
    updateOffer,
    setLastQueryResponse,
    setOfferResponse,
    setDistrictForm,
    updateDistrictForm,
    clearDistrictForm,
    setSubDistrictForm,
    updateSubDistrictForm,
    clearSubDistrictForm,
    clearOfferResponse,
    clearLastQueryResponse,
    resetForm,
    setIDs,
    setActiveTab
} = plotFormSlice.actions;

export default plotFormSlice.reducer;
