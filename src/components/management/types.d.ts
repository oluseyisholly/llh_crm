import { RoleRequest } from '@llh/_shared/namespace/role';

// Updated AdminTypes to include password change fields
export type AdminTableProps = {
    data: AdminTypes[];
};

export type AdminTypes = {
    id: string;
    lastName: string;
    firstName: string;
    email: any;
    roleData?: RoleData;
    phoneNumber?: string;
    gender?: string;
    roleId: string;
    password?: string;
    currentPassword?: string;
    newPassword?: string;
    meta?: any;
    countryCode: string;
};

type RoleData = {
    name: string;
    department?: string;
};

export type RoleTableProps = {
    data: RoleRequest[];
};

export type RoleTypes = {
    id: string;
    name: string;
    description: string;
};

export type PermissionType = {
    name: string;
    description: string;
};
