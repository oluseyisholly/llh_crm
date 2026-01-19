import { ApiRequest } from '..';

export interface RoleRequest {
    permission: Permissions[];
    name: string;
    description: string;
    department?: string;
    id?: string;
}

export interface Permissions {
    module: string;
    permissions: SubPermissions;
}

interface SubPermissions {
    canCreate: boolean;
    canView: boolean;
    canUpdate: boolean;
    canDelete: boolean;
}

export interface RoleRequestExtended extends ApiRequest {
    payload?: RoleRequest;
}
