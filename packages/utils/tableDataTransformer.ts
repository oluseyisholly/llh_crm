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

export const formatOffers = (apiData: OfferNameSpace.IOffer[]): Offer[] => {
    // console.log('offer: ', apiData?.data?.edges);

    return apiData.map((offer) => ({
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
            ? offer.paymentTerms.map((term) => ({
                  ...term,
                  termValue: term.termValue !== undefined ? term.termValue : 0
              }))
            : [],
        discountAdded: offer.discountAdded,
        totalPurchasedPrice: offer.totalPurchasedPrice,
        numberOfPlots: offer.numberOfPlots,
        offerDocument: offer.offerDocument as string,
        sqmState: offer.sqmState as string,
        publicDocument: offer.publicDocument as string,
        cancelReason: offer.cancelReason as string,
        createdAt: (offer as any).createdAt || offer.offerDate || undefined,
        meta: (offer as any).meta || undefined

        // dueDate: offer.dueDate,
    }));
};

export const formatOfferDocument = (offer: Offer): Partial<IOfferDocumentData> => {
    // const offer = incomingData.data;
    const discountPercent = offer.discountAdded || 0;
    // const totalPrice = offer.totalPurchasedPrice || 0;

    const feeRate = 0.05; // 5% fees

    const totalSqm = (Array.isArray(offer.plotDetails) ? offer.plotDetails : []).reduce((sum, plot) => {
        if (!plot.sqmType || !plot.numberOfPlots) return sum;
        const sqm = parseInt(plot.sqmType.replace('sqm', ''));
        return sum + sqm * plot.numberOfPlots;
    }, 0);

    const landPrice = totalSqm * (offer?.pricePerSqm as number);
    const fees = landPrice * feeRate;
    const discountAmount = landPrice * (discountPercent / 100);
    const totalPrice = landPrice + fees - discountAmount;

    return {
        district: offer.district || 'N/A',
        landUse: offer.landUse || 'N/A',
        investorName: offer.investorName || 'N/A',
        // investorEmail: 'N/A', // Will need to be populated from investor data
        // phone: 'N/A', // Will need to be populated from investor data
        // address: 'N/A', // Will need to be populated from investor data
        // gender: 'male', // Default to male, can be improved with actual data
        density: offer.density || 'N/A',
        landPreference: offer.landPreference || 'N/A',
        plots: offer.plotDetails || [],
        discount: offer.discountAdded,
        totals: {
            totalSqm: offer.totalSizeSqm || 0,
            landPrice: offer.pricePerSqm || 0,
            discountAmount: discountAmount,
            discountAmountInWords: discountAmount > 0 ? toWords(discountAmount) : 'zero',
            actualAmountInWords: landPrice > 0 ? toWords(landPrice) : 'zero',
            vatAmountInWords: fees > 0 ? toWords(fees) : 'zero',
            totalPrice: totalPrice,
            vatPrice: fees,
            actualPrice: landPrice,
            perSquareMeter: offer.pricePerSqm || 0,
            totalPriceInWords: totalPrice > 0 ? toWords(totalPrice) : 'zero'
        },
        offerNumber: offer.id || 'N/A',
        validUntil: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString('en-GB'),
        date: offer.offerDate
            ? new Date(offer.offerDate).toLocaleDateString('en-GB')
            : new Date().toLocaleDateString('en-GB'),
        paymentTerms: offer.paymentTerms || []
    };
};
