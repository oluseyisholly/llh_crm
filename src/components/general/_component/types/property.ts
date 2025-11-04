import { IPaymentTerms } from '@llh/_shared/namespace';
import { PlotNameSpace } from '@llh/_shared/namespace/plot';

export type District = {
    id: string;
    name: string;
    totalPlots: number;
    totalSqm: number;
    image: string;
};

export type Property = {
    id: string;
    district?: string;
    landUse: string;
    density: string;
    preference: string;
    status: 'available' | 'paid-fully' | 'default';
    totalSqm: number;
    pricePerSqm: number;
    soldPlots: number;
    availableSqm: number;
    image: string;
    outstanding?: number;
    nextPaymentDue?: string;
    investor?: string;
};

export type Filters = {
    phase: string;
    district?: string;
    landUse: string;
    density: string;
    preference: string;
};

export interface SubDistrictViewProps {
    // selectedDistrict: District;
    properties?: PlotNameSpace.ISubDistrict[];
    itemsPerPage?: number;
    slug: string;
    isLoading: boolean;
    districtId?: string;
}

export interface ILandCost {
    id?: string | number;
    numberOfPlots: number | undefined;
    sqmType: string;
}

export type statProp = {
    id: string;
    title: string;
    total: string | number | undefined;
};

export type PlotQueryParams = {
    phase: string;
    district: string;
    landUse: string;
    density: string;
    landPreference: string;
    sizeSqm: number;
};

export type PropertyOption = {
    phase: string[];
    district: string[];
    landUse: string[];
    density: string[];
    // preference: string[];
    sizeSqm: number[];
    landPreference: string[];
    lanSize?: string[];
};

export interface IOfferDocumentData {
    investorName: string;
    investorEmail: string;
    phone: string;
    address: string;
    plots: ILandCost[];
    discount: number;
    totals: {
        totalSqm: number;
        landPrice: number;
        fees?: number;
        discountAmount: number;
        discountAmountInWords: string;
        totalPrice: number;
        perSquareMeter: number;
        totalPriceInWords: string;
        actualAmountInWords: string;
        vatAmountInWords: string;    
        vatPrice: number;
        actualPrice: number;

    };
    offerNumber: string;
    date: string;
    validUntil: string;
    density: string;
    landUse: string;
    landPreference: string;
    gender: string;
    district?: string;
    paymentTerms?: IPaymentTerms[];
    offerDocument: string;
}
