import { ApiRequest, AppObject, IPaymentTerms } from '../index';

export namespace PlotNameSpace {
    export interface Plot extends AppObject {
        phase: string;
        numberOfPlots: number | undefined;
        district: string;
        landUse: string;
        density: string;
        pricePerPlot: number | undefined;
        sizeSqm: number | undefined;
        landPreference: string;
        description: string;
        completionDate: string | null;
        reclaimationStartDate: string | null;
        constructionStartDate: string | null;
        status: string;
        images: File[] | string[];
        publicDocuments: File[] | string[];
        offerDocuments: File[] | string[];
        paymentTerms: IPaymentTerms[];
        investor?: T;
        // meta: Dict | null;
    }

    export interface PlotRequest extends ApiRequest {
        payload?: {
            id?: string;
            phase: string;
            landUse: string;
            sizeSqm: string;
            district: string;
            density: string;
            landPreference: string;
        };
    }

    export interface District extends AppObject {}
}
