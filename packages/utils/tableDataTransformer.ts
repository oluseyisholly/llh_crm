import { ApiArrayResponse } from '@llh/_shared/namespace';
import { OfferNameSpace } from '@llh/_shared/namespace/offer';
import { TransactionNameSpace } from '@llh/_shared/namespace/transaction';
import { Offer } from '@llh/components/general/_component/types/offers';

export type TransactionRow = {
    id: string;
    trxId: string;
    investorName: string;
    district: string;
    amount: string;
    accNo: string;
    createdAt: string;
    status: string;
};

export const formatTransactions = (
    apiData: ApiArrayResponse<TransactionNameSpace.TransactionResponse[]>
): TransactionRow[] => {
    return apiData.data.edges.map((trx) => ({
        id: trx.id,
        createdAt: new Date(trx.meta?.createdAt ?? Date.now()).toDateString(),
        trxId: trx.trxId,
        investorName: `${trx.investor.firstName} ${trx.investor.lastName}`,
        accNo: '0243656879',
        district: trx.subDistrict.district,
        amount: `₦${Number(trx.amount).toLocaleString()}`, // format as currency
        status: trx.trxStatus
    }));
};
export const formatOffers = (apiData: ApiArrayResponse<OfferNameSpace.IOffer[]>): Offer[] => {
    return apiData.data.edges.map((offer) => ({
        id: offer.id,
        district: offer.district,
        landUse: offer.landUse,
        investorName: `${offer?.investor?.firstName} ${offer?.investor?.lastName}`,
        density: offer.density,
        landPreference: offer.landPreference,
        plots: offer.numberOfPlots, // format as currency
        totalSizeSqm: offer.totalSizeSqm,
        dueDate: offer.dueDate,
        status: offer.status,
        subDistrictId: offer.subDistrictId,
        plotDetails: offer.plotDetails,
        offerDate: offer.offerDate,
        pricePerSqm: offer.pricePerSqm,
        paymentTerms: offer.paymentTerms
        // dueDate: offer.dueDate,
    }));
};
