/* eslint-disable @typescript-eslint/no-namespace */
import { Dict } from '@packages/types';
import { AppObject } from '..';

export namespace TransactionNameSpace {
    export interface TransactionWithInvestorsDetails extends AppObject {
        trxId: string;
        investorId: string;
        paymentStatus: string;
        investorName: string;
        email: string;
        phoneNumber: string;
        type: string | null;
        agentName: string;
    }
    export interface TransactionTypes extends AppObject {
        trxId: string;
        investorId: string;
        subDistrictId: string;
        amount: number;
        trxStatus: string;
        paymentStatus: string;
        paymentMethod: string;
        hasFullyPaid: boolean;
        meta: Record<string, any>;
        investor?: Investor | null;
        subDistrict?: SubDistrict | null;
    }

     export interface BalanceType extends AppObject {
        totalBalance: number;
    }

    export interface ICreateTransaction extends AppObject {
        trxId: string;
        subDistrictId: string;
        investorId: string;
        amount: number;
        trxStatus: string; //received, pending, failed
        paymentMethod: string;
        paymentStatus: string; //fully-paid, partially-paid
        hasFullyPaid: boolean;
        meta?: Record<string, any>;
    }
    export interface TransactionResponse extends AppObject {
        id: string;
        plot?: {
            district: string;
        };
        plotSize?: number;
        subDistrictId: string;
        trxId: string;
        investorId: string;
        amount: string;
        trxStatus: string;
        paymentMethod: string;
        paymentStatus: string;
        hasfullyPaid: boolean;
        meta: Dict | null;
        investor: {
            id: string;
            firstName: string;
            lastName: string;
        };
        subDistrict: {
            id: string;
            district: string; //new
        };
    }
}

interface SubDistrict {
    district: string;
}

interface Investor {
    id: string;
    firstName: string;
    lastName: string;
}


