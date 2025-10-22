import { ApiRequest, AppObject } from '..';

export type RequestTableProps = {
    data: RequestsType[];
};

export interface RequestsType extends AppObject {
    id?: string;
    name: string;
    status: string;
    description: string;
    requestType: string;
    requestTypeOption: string;
    declineDescription?: string;
    admin?: AdminData | null;
    adminId?: string;
    roleId?: string;
    role?: RoleData;
    customerId?: string;
}

type AdminData = {
    firstName: string;
    lastName: string;
};

type RoleData = {
    name: string;
};

export interface RequestsTypeExtended extends ApiRequest {
    payload?: RequestsType;
}
