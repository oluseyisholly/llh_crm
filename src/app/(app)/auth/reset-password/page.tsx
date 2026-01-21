'use client';

import ResetPasswordComponent from '@llh/components/ui/reset-password';
import React, { useEffect } from 'react';

const ResetPasswordPage = () => {
    useEffect(() => {
        const proj = localStorage.getItem('project');
        if (!proj) {
            window.location.href = '/';
        }
    }, []);

    return <ResetPasswordComponent />;
};

export default ResetPasswordPage;



