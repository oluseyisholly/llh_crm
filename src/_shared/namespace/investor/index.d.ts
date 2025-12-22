import { ApiRequest, AppObject } from '../index';

export namespace InvestorNameSpace {
    export interface Investor extends AppObject {
        firstName: string;
        lastName: string;
        email: string;
        phoneNumber: string;
        city: string;
        country: string;
        agent: string;
        agentCodefk: string;
        status: string;
        lastInteractionDate: string;
        verified: boolean;
        meta: Dict | null;
        agentAs?: {
            id: string;
            firstName: string;
            lastName: string;
            agentCode: string;
        };
        kyc?: {
            id: string;
            status: 'approved' | 'declined' | 'pending';
        } | null;
    }

    export interface InvestorKYC extends AppObject {
        status: any;
        bvn: string;
        nin: string;
        photo: string;
        investor: string;
        address: string;
        documents: {
            url: string;
            name: string;
            type: string;
        };
        employer: {
            name: string;
            address: string;
            phoneNumber: string
        };
        nextOfKin: Dict | null;
        meta: Dict | null;
    }

    export interface InvestorRequest extends ApiRequest {
        payload?: {
            id?: string;
            firstName: string;
            lastName: string;
            email: string;
            phoneNumber: string;
            city: string;
            country: string;
            password: string;
        };
    }
     export interface InvestorKycRequest extends ApiRequest {
        payload?: InvestorKYC
    }
}
