import BackButton from '@llh/components/general/backbutton';
import RoleCardedTable from '@llh/components/management/role/cardedTable';
import React from 'react';

const Role = () => {
    return (
        <div className="w-full px-[5px] lg:px-[70px] py-5">
            <section className="flex items-center gap-[16px] pb-[80px]">
                <BackButton isArrow={true}  isBadge={false} />
                <h1 className="text-2xl font-semibold">Manage Roles</h1>
            </section>
            <section>
                <RoleCardedTable />
            </section>
        </div>
    );
};

export default Role;
