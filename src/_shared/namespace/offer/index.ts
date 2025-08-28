/* eslint-disable @typescript-eslint/no-namespace */
import { Dict } from '@packages/types';
import { AppObject, IPaymentTerms } from '..';
import { PlotNameSpace } from '../plot';

export namespace OfferNameSpace {
    export type OfferStatus =
        | 'request'
        | 'accepted'
        | 'declined'
        | 'renegotiate'
        | 'approval'
        | 'approved'
        | 'expired'
        | 'sent';

    export interface IOffer extends Partial<PlotNameSpace.PlotDefaultAttributes> {
        subDistrictId: string;
        investorId: string;
        phase: string;
        status: OfferStatus;
        sqmState: string | null; //reserved, sold
        plotDetails: {
            numberOfPlots: number;
            sqmType: string;
        }[];
        offerDate?: string;
        dueDate?: string;
        numberOfPlots: number;
        totalSizeSqm: number;
        discountAdded: number | null;
        totalPurchasedPrice: number;
        hasMadePayment: boolean;
        offerDocument: string | null;
        subDistrict?: Partial<PlotNameSpace.ISubDistrict>;
        investor?: Partial<PlotNameSpace.IInvestor>;
    }

    export interface ICreateOfferRequest extends AppObject {
        subDistrictId: string;
        investorId: string;
        plotDetails: {
            numberOfPlots: number;
            sqmType: string;
        }[];
    }

    export interface ISendOrAcceptOffer extends AppObject {
        subDistrictId: string;
        density: string;
        district: string;
        landUse: string;
        landPreference: string;
        pricePerSqm: number;
        reclaimationStartDate: string;
        completionDate: string;
        constructionStartDate: string;
        description: string;
        images: string[];
        publicDocument?: string;
        paymentTerms: IPaymentTerms[];
        status: string;
        totalPurchasedPrice: number;
        discountAdded: number;
    }
}
