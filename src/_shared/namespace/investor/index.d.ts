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
        status: string;
        lastInteractionDate: string;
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
}
