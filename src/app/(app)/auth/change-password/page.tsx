'use client';

import React, { useEffect } from 'react';
import ChangePasswordComponent from '@llh/components/ui/change-password';

const ChangePasswordPage = () => {
    useEffect(() => {
        const proj = localStorage.getItem('project');
        if (!proj) {
            window.location.href = '/';
        }
    }, []);

    return <ChangePasswordComponent />;
};

export default ChangePasswordPage;



