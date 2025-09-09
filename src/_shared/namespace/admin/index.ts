import { ApiRequest, AppObject } from '..';

export interface AdminResponse extends AppObject {
    firstName: string;
    lastName: string;
    email: string;
    role: string;
}

export interface AdminTypes {
    id: string;
    lastName: string;
    firstName: string;
    email: any;
    roleData?: RoleData;
    phoneNumber?: string;
    gender?: string;
    roleId: string;
    password?: string;
    isActive?: boolean
}

type RoleData = {
    name: string;
};

export interface AdminRequestExtended extends ApiRequest {
    payload?: AdminTypes;
}
