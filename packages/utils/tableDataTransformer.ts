import { ApiArrayResponse } from '@llh/_shared/namespace';
import { TransactionNameSpace } from '@llh/_shared/namespace/transaction';
import { Dict } from '@packages/types';

export type TransactionRow = {
    id: string;
    trxId: string;
    investorName: string;
    district: string;
    amount: string;
    plotSize: string;
    createdAt: string;
    status: string;
};

export const formatTransactions = (
    apiData: ApiArrayResponse<TransactionNameSpace.TransactionResponse[]>
): TransactionRow[] => {
    return apiData.data.edges.map((trx) => ({
        id: trx.id,
        trxId: trx.trxId,
        investorName: `${trx.investor.firstName} ${trx.investor.lastName}`,
        district: trx.plot.district,
        amount: `₦${Number(trx.amount).toLocaleString()}`, // format as currency
        plotSize: '2',
        createdAt: new Date(trx.meta?.createdAt ?? Date.now()).toDateString(),
        status: trx.trxStatus
    }));
};
