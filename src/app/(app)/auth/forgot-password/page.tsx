'use client';

import ForgotPasswordComponent from '@llh/components/ui/forgot-password';
import React, { useEffect } from 'react';

const ForgotPasswordPage = () => {
    useEffect(() => {
        const proj = localStorage.getItem('project');
        if (!proj) {
            window.location.href = '/';
        }
    }, []);

    return <ForgotPasswordComponent />;
};

export default ForgotPasswordPage;



