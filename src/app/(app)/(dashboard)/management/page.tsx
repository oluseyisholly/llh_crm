import AdminCardedTable from '@llh/components/management/cardedTable';
import React from 'react';

const Admin = () => {
    return (
        <div className="w-full px-[5px] lg:px-[70px] py-5">
            <section className="flex items-center justify-between pb-[80px]">
                <h1 className="text-2xl font-semibold">Management</h1>
            </section>
            <section>
                <AdminCardedTable />
            </section>
        </div>
    );
};

export default Admin;
