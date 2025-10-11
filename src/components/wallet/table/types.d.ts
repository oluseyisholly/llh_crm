export type TransactionTableProps = {
    data: TransactionTypes[];
};

interface TransactionTypes {
    id: string;
    trxId: string;
    investorId: string;
    subDistrictId: string;
    amount: number;
    trxStatus: string;
    paymentStatus: string;
    paymentMethod: string;
    hasFullyPaid: boolean;
    meta: Record<string, any>;
    createdAt: string;
    updatedAt: string;
    deletedAt: null;
    investor?: Investor;
    subDistrict?: SubDistrict;
}

interface SubDistrict {
    district: string;
}

interface Investor {
    id: string;
    firstName: string;
    lastName: string;
}
