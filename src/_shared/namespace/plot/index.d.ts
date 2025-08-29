import { AppObject, IPaymentTerms } from '../index';
import { OfferNameSpace } from '../offer';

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

    // export interface PlotRequest extends ApiRequest {
    //     payload?: {
    //         id?: string;
    //         phase: string;
    //         landUse: string;
    //         sizeSqm: string;
    //         district: string;
    //         density: string;
    //         landPreference: string;
    //     };
    // }

    export interface IDistrict extends AppObject {
        name: string;
        totalSquareMeters: number;
        phase: string;
    }

    export interface ITotals extends AppObject {
        totalSquareMeters: number;
        availableSquareMetre: number;
        soldPlots: number;
    }

    export interface PlotDefaultAttributes {
        id?: string;
        density: string;
        district: string;
        landUse: string;
        landPreference: string;
        publicDocument: string;
        images: string[];
        description: string;
        reclaimationStartDate: string;
        completionDate: string;
        constructionStartDate: string;
        paymentTerms: {
            percentage: string;
            term: string;
            isPaid?: boolean;
        }[];
        pricePerSqm: number;

        deletedAt?: string;
        createdAt?: string;
        updatedAt?: string;
    }
    export interface ISubDistrict extends PlotDefaultAttributes {
        districtId: string;
        soldPlots: number;
        totalSqm: number;
        availableSqm: number;
        pricePerSqm: number;
        status: string;
        districtData?: Partial<IDistrict>;
    }

    export interface IInvestor extends AppObject {
        firstName: string;
        lastName: string;
        email: string;
        phoneNumber: string;
        password: string;
        isActive: boolean;
        city: string;
        country: string;
        agent: string;
        status: string;
        lastInteractionDate: Date;
        meta: Record<string, any>;
    }

    export interface IPurchasedPlot extends AppObject {
        offerId: string;
        status: string; // paid-fully, paid-half
        landSerialNo: string;
        pricePerSqm: number;
        dateSold: string;
        discountAdded: number;
        totalPurchasePrice: number;
        investorId: string;
        offer?: Partial<OfferNameSpace.IOffer>;
        investor?: Partial<IInvestor>;
    }
    export interface IAllPurchasedPlot extends AppObject {
        plotId: string;
        status: string; // paid-fully, paid-half
        nextPaymentDue: string;
        outstanding: number;
        district: string;
        density: string;
        landUse: string;
        preference: string;
        plotSize: number;
        sizeSqm: number;
        investorName: string;
    }
}
