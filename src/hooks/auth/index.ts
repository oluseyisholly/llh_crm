import { MutationTrigger } from '@reduxjs/toolkit/dist/query/react/buildHooks';
import { useAppDispatch, useAppSelector } from '@llh/redux/store';

import {
    useChangePasswordMutation,
    useForgotPasswordMutation,
    useSignInMutation,
    useUpdatePasswordMutation,
    useUpdateUserMutation,
} from '@llh/services/auth';
import { logout } from '@llh/redux/slices/auth';
import { AUTH_TOKEN_KEY } from '@llh/_shared/constant';
import { useRouter } from 'next/navigation';
import { Dict } from '@llh/types/types';

interface UseAuthReturnType {
    // mutations
    signIn: MutationTrigger<any>;
    forgotPassword: MutationTrigger<any>;    updatePassword: MutationTrigger<any>;
    changePassword: MutationTrigger<any>;
    updateUser: MutationTrigger<any>;

    // response
    signInResponse: Dict;
    forgotPasswordResponse: Dict;
    updatePasswordResponse: Dict;
    changePasswordResponse: Dict;
    updateUserResponse: Dict;
    authData: Dict | null;
    sessionToken: string | undefined;
    isOwner: boolean;

    handleLogout: () => void;
}

export const useAuth = (): UseAuthReturnType => {
    const router = useRouter();
    const dispatch = useAppDispatch();
    const [signIn, signInResponse] = useSignInMutation();
    const [forgotPassword, forgotPasswordResponse] = useForgotPasswordMutation();
    const [updatePassword, updatePasswordResponse] = useUpdatePasswordMutation();
    const [changePassword, changePasswordResponse] = useChangePasswordMutation();
    const [updateUser, updateUserResponse] = useUpdateUserMutation();

    const { authData = {}, isOwner } = useAppSelector((state) => state.auth);

    const handleLogout = () => {
        dispatch(logout());
        if (typeof window !== 'undefined') {
            localStorage.clear();
        }
        router.push('/');
    };

    const getCookieValue = (name?: string): string | undefined => {
    if (!name || typeof name !== 'string') return undefined; // guard against undefined or non-string names
    if (typeof document === 'undefined') return undefined; // guard for SSR
    const escapedName = name.replace(/([.$?*|{}()\[\]\\\/\+^])/g, '\\$1');
    const match = document.cookie.match(new RegExp('(?:^|; )' + escapedName + '=([^;]*)'));
    return match ? decodeURIComponent(match[1]) : undefined;
};

    const sessionToken: string | undefined = getCookieValue(AUTH_TOKEN_KEY);

    return {
        signIn,
        forgotPassword,
        updatePassword,
        changePassword,
        updateUser,
        
        // response
        signInResponse,
        forgotPasswordResponse,
        updatePasswordResponse,
        changePasswordResponse,
        updateUserResponse,

        authData,
        sessionToken,
        isOwner,

        handleLogout
    };
};
