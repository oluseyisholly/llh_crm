import { Permissions } from '@llh/_shared/namespace/role';

export const ModuleKeys = {
    admin: 'Admin',
    investor: 'Invest',
    role: 'Role'
};

export const actionKeys = {
    canView: 'canView',
    canUpdate: 'canUpdate',
    canDelete: 'canDelete',
    canCreate: 'canCreate'
};

export function findAction( moduleKey: string, actionKey: string, permissions: Permissions[]) {
    try {
        const permission = permissions.find((item) => item.module == moduleKey);
        return permission?.permissions[actionKey];
    } catch (err) {
        return false;
    }
}
