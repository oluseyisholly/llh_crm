import { ApiRequest, AppObject } from "..";

export type RequestTableProps = {
    data: RequestsType[];
};

export interface RequestsType extends AppObject {
    id?: string;
    name: string;
    status: string;
    description: string;
    declineDescription?: string;
    admin?: AdminData | null;
    adminId?: string;
};

type AdminData = {
    firstName: string;
    lastName: string;
};


export interface RequestsTypeExtended extends ApiRequest {
    payload?: RequestsType;
}

