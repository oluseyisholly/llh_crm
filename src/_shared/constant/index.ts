export const GET = 'GET';
export const POST = 'POST';
export const PUT = 'PUT';
export const PATCH = 'PATCH';
export const DELETE = 'DELETE';

/** URL */
export const ADMIN_URLS = {
    AUTH: {
        signInUrl: 'admins/login',
        forgotPasswordUrl: 'admins/forgot-password',
        resetPasswordUrl: 'admins/reset-password',
        changePasswordUrl: 'admins/change-password',
        roles: 'roles',
        user: 'users/me'
    },
    INVESTOR: {
        index: 'investors',
        download: 'investors/download'
    },
    KYC: {
        index: 'kyc'
    },
    PLOT: {
        index: '/plots',
        district: '/districts',
        sub_district: '/sub-districts',
        offer: '/offers',
        phase: '/phases'
    },
    TRANSACTION: {
        index: 'transactions',
        download: 'transactions/download'
    },
    AUDITLOGS: {
        index: 'audit-trails',
        download: 'audit-trails/download'
    },
    WALLET: {
        index: 'wallets/application-balance'
    },
    ADMIN: {
        index: 'admins',
        download: 'download',
        deactivate: 'admins/deactivate'
    },
    ROLE: {
        index: 'roles',
        download: 'download',
        permissions: 'roles/permissions'
    },

    AGENT: {
        index: 'admins/agents'
    },

    REQUEST: {
        index: 'requests',
        treat: 'requests/treat',
        decline: 'requests/decline',
        download: 'requests/download'
    }
};

export const AUTH_TOKEN_KEY = process.env.NEXT_PUBLIC_STORAGE_KEY as string;
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL as string;
export const NEXT_PUBLIC_URL = process.env.NEXT_PUBLIC_URL as string;
export const API_KEY = process.env.NEXT_PUBLIC_API_KEY as string;
