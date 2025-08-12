export const GET = 'GET';
export const POST = 'POST';
export const PUT = 'PUT';
export const PATCH = 'PATCH';
export const DELETE = 'DELETE';

/** URL */
export const AUTH = {
    signUpUrl: 'auth/sign-up',
    signInUrl: 'auth/sign-in',
    socialUrl: 'auth/social',
    verifyEmailUrl: 'auth/verify-email',
    sendVerificationUrl: 'auth/send-verification',
    forgotPasswordUrl: 'auth/password-reset',
    updatePasswordUrl: 'auth/reset-password',
    changePasswordUrl: 'auth/change-password',
    roles: 'roles',
    user: 'users/me'
};

export const INVESTOR = {
    links: 'shtner/links',
};

export const AUTH_TOKEN_KEY = process.env.NEXT_PUBLIC_STORAGE_KEY as string;
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL as string;
export const NEXT_PUBLIC_URL = process.env.NEXT_PUBLIC_URL as string;
export const API_KEY = process.env.NEXT_PUBLIC_API_KEY as string;

