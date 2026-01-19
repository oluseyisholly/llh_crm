import { Permissions } from '@llh/_shared/namespace/role';
import { NavLink } from '@llh/types/types';

export const ModuleKeys = {
    admin: 'Admin',
    investor: 'Investor',
    role: 'Role',
    dashboard: 'Dashboard',
    plot: 'Plots',
    audit: 'Audit',
    agent: 'Agent',
    wallet: 'Wallet',
    request: 'Request',
    blog: 'Blog',
    offers: 'Offers'
};

export const actionKeys = {
    canView: 'canView',
    canUpdate: 'canUpdate',
    canDelete: 'canDelete',
    canCreate: 'canCreate',
    canTreat: 'canTreat',
    canApprove: 'canApprove'
};

export function findAction(moduleKey: string, actionKey: string, permissions: Permissions[]) {
    try {
        const permission = permissions.find((item) => {
            return item.module.toLowerCase() === moduleKey.toLowerCase();
        });
        return permission?.permissions[actionKey];
    } catch (err) {
        return false;
    }
}

export function filterNavActions(NavLink: NavLink[], permissions: Permissions[]) {
    return NavLink.filter((item) => {
        const moduleObject = permissions.find((permission) => permission.module === item.moduleKey);

        return moduleObject ? moduleObject.permissions.canView : true;
    });
}

const formatKey = (key: string) =>
    key
        .replace(/^can/, 'Can') // replace starting "can" with "Can"
        .replace(/([A-Z])/g, ' $1') // insert spaces before caps
        .trim();

export function buildPermissionLabel(key: string, entity: string) {
    return `${formatKey(key)} ${entity}`;
}
