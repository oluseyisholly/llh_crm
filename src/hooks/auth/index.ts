import { MutationTrigger } from '@reduxjs/toolkit/src/query/react/buildHooks';
import { useAppDispatch, useAppSelector } from '@llh/redux/store';

import {
    useChangePasswordMutation,
    useForgotPasswordMutation,
    useSendVerificationMutation,
    useSignInMutation,
    useSignUpMutation,
    useUpdatePasswordMutation,
    useUpdateUserMutation,
} from '@llh/services/auth';
import { logout } from '@llh/redux/slices/auth';
import { AUTH_TOKEN_KEY } from '@llh/_shared/constant';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';
import { Dict } from '@llh/types/types';

interface UseAuthReturnType {
    // mutations
    signIn: MutationTrigger<any>;
    signUp: MutationTrigger<any>;
    forgotPassword: MutationTrigger<any>;
    sendVerification: MutationTrigger<any>;
    updatePassword: MutationTrigger<any>;
    changePassword: MutationTrigger<any>;
    updateUser: MutationTrigger<any>;

    // response
    signInResponse: Dict;
    signUpResponse: Dict;
    forgotPasswordResponse: Dict;
    sendVerificationResponse: Dict;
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
    const [signUp, signUpResponse] = useSignUpMutation();
    const [signIn, signInResponse] = useSignInMutation();
    const [sendVerification, sendVerificationResponse] = useSendVerificationMutation();
    const [forgotPassword, forgotPasswordResponse] = useForgotPasswordMutation();
    const [updatePassword, updatePasswordResponse] = useUpdatePasswordMutation();
    const [changePassword, changePasswordResponse] = useChangePasswordMutation();
    const [updateUser, updateUserResponse] = useUpdateUserMutation();

    const { authData = {}, isOwner } = useAppSelector((state) => state.auth);

    const handleLogout = () => {
        dispatch(logout());
        router.push('/landing');
    };

    const sessionToken: string | undefined = Cookies.get(AUTH_TOKEN_KEY);

    return {
        signUp,
        signIn,
        sendVerification,
        forgotPassword,
        updatePassword,
        changePassword,
        updateUser,
        
        // response
        signUpResponse,
        signInResponse,
        sendVerificationResponse,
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
