'use client';
import Header from '@llh/components/general/_component/header';
import RoleCardedTable from '@llh/components/management/role/cardedTable';
import React from 'react';
import ContentBody from '../../../body';
import Form from '@llh/components/management/role/form';
import AddRole from '@llh/components/management/role/addRole';

const Role = (): React.JSX.Element => {
    return (
        <div className="w-full ">
            <Header hasBack={true} title={'Add New Role'} />
            <ContentBody>
                <AddRole/>
            </ContentBody>
        </div>
    );
};

export default Role;
