import { IPaymentTerms } from '@llh/_shared/namespace';
import { OfferNameSpace } from '@llh/_shared/namespace/offer';
import { ILandCost } from './property';

export type Offer = {
    id?: string;
    density?: string;
    district?: string;
    landUse?: string;
    landPreference?: string;
    pricePerSqm?: number;
    reclaimationStartDate?: string;
    completionDate?: string;
    constructionStartDate?: string;
    description?: string;
    images?: string[];
    publicDocument?: string;
    paymentTerms?: IPaymentTerms[];
    status?: OfferNameSpace.OfferStatus;
    totalPurchasedPrice?: number;
    discountAdded?: number;
    investorName?: string;
    numberOfPlots?: number;
    totalSizeSqm?: number;
    // daysToExpiration?: string;
    subDistrictId?: string;
    phase?: string;
    dueDate?: string;
    offerDate?: string;
    createdAt?: string;
    offerDocument?: string;
    sqmState?: string;
    cancelReason?: string;
    // numberOfPlots?: number,
    meta?: { viewedAt?: string; viewedBy?: string; [key: string]: any };
    plotDetails?: ILandCost[];
};

export type OfferCreationType = {
    id?: string;
    density?: string;
    district?: string;
    landUse?: string;
    landPreference?: string;
    pricePerSqm?: number;
    reclaimationStartDate?: string;
    completionDate?: string;
    constructionStartDate?: string;
    description?: string;
    images?: string[];
    publicDocument?: string;
    paymentTerms?: IPaymentTerms[];
    status?: OfferNameSpace.OfferStatus;
    totalPurchasedPrice?: number;
    discountAdded?: number;
    investorName?: string;
    plots?: number;
    totalSizeSqm?: number;
    investorId?: string;
    numberOfPlots?: number;
    hasMadePayment?: boolean;
    // daysToExpiration?: string;
    subDistrictId?: string;
    phase?: string;
    dueDate?: string;
    offerDate?: string;
    offerDocument?: string;
    sqmState?: string;

    plotDetails?: ILandCost[];
};

export type TableColumn = {
    key: string;
    label: string;
    width?: string;
};

export type ActionButton = {
    label: string;
    variant: 'primary' | 'secondary' | 'success' | 'warning';
    onClick: (offer: Offer) => void;
};
