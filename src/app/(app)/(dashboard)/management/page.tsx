'use client';

import ManagementCardedTable from '@llh/components/management/TabCardedTable';
import { useAppSelector } from '@llh/redux/store';
import React from 'react';

const Admin = () => {
    const { auth } = useAppSelector((state) => state);

    return (
        <div className="w-full px-[5px] lg:px-[70px] py-5">
            <section className="flex items-center justify-between pb-4 md:pb-6">
                <h1 className="text-2xl font-black">{auth?.authData?.isAdmin ? 'Management' : 'Admin'}</h1>
            </section>
            <section>
                <ManagementCardedTable />
            </section>
        </div>
    );
};

export default Admin;
