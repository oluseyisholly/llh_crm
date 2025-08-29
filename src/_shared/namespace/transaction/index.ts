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
    export interface TransactionTypes extends AppObject{
        trxId: string;
        investorId: string;
        subDistrictId: string;
        amount: number;
        trxStatus: string;
        paymentStatus: string;
        paymentMethod: string;
        hasFullyPaid: boolean;
        meta: null;
        investor?: Investor | null;
            subDistrict?: SubDistrict | null;
    }
    export interface TransactionResponse extends AppObject {
        id: string;
        plotId: string;
        trxId: string;
        investorId: string;
        amount: string;
        trxStatus: string;
        paymentMethod: string;
        paymentStatus: string;
        hasfullyPaid: boolean;
        paidPercentages: number[];
        plotSize: number; // new add to model
        meta: Dict | null;
        investor: {
            id: string;
            firstName: string;
            lastName: string;
        };
        plot: {
            id: string;
            landUse: string;
            landPreference: string;
            density: string;
            sizeSqm: string;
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
