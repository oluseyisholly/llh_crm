/** @format */
'use client';

import LoginComponent from '@llh/components/ui/login';
import React, { useEffect } from 'react';

const LoginPage = () => {
    useEffect(() => {
        const proj = localStorage.getItem('project');

        if (!proj) {
            window.location.href = '/';
        }
    }, []);

    return <LoginComponent />;
};

export default LoginPage;
