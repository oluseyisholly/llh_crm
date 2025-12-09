'use client';
import Header from '@llh/components/general/_component/header';
import React from 'react';
import ContentBody from '../../body';
import AddEmployee from '@llh/components/management/add';

const Admin = (): React.JSX.Element => {
    return (
        <div className="w-full ">
            <Header hasBack={true} title={'Add Employee'} />
            <ContentBody>
                <AddEmployee />
            </ContentBody>
        </div>
    );
};

export default Admin;
