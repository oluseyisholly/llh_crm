import { ApiArrayResponse } from '@llh/_shared/namespace';
import { OfferNameSpace } from '@llh/_shared/namespace/offer';
import { TransactionNameSpace } from '@llh/_shared/namespace/transaction';
import { Offer } from '@llh/components/general/_component/types/offers';
import { ILandCost, IOfferDocumentData } from '@llh/components/general/_component/types/property';
import { toWords } from 'number-to-words';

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
    // console.log('offer: ', apiData?.data?.edges);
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
        paymentTerms: offer.paymentTerms,
        discountAdded: offer.discountAdded,
        totalPurchasedPrice: offer.totalPurchasedPrice,
        numberOfPlots: offer.numberOfPlots,
        sqmState: offer.sqmState as string
        // dueDate: offer.dueDate,
    }));
};

export const formatOfferDocument = (offer: Offer): Partial<IOfferDocumentData> => {
    // const offer = incomingData.data;
    return {
        district: offer.district,
        landUse: offer.landUse as string,
        investorName: offer.investorName,
        // investorEmail: `${offer?.investor?.email}`,
        density: offer.density as string,
        landPreference: offer.landPreference as string,
        plots: offer.plotDetails as ILandCost[], // format as currency
        totals: {
            totalSqm: offer.totalSizeSqm as number,
            landPrice: offer.pricePerSqm as number,
            discountAmount: offer.discountAdded as number,
            discountAmountInWords: toWords(offer.discountAdded as number),
            totalPrice: offer.totalPurchasedPrice as number,
            perSquareMeter: offer.totalSizeSqm as number,
            totalPriceInWords: toWords(offer.totalPurchasedPrice as number)
        },
        validUntil: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString('en-GB'),
        date: new Date().toLocaleDateString('en-GB'),
        paymentTerms: offer.paymentTerms
    };
};
