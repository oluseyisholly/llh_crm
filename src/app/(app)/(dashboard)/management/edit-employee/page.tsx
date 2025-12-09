'use client';
import Header from '@llh/components/general/_component/header';
import React from 'react';
import ContentBody from '../../body';
import UpdateEmployee from '@llh/components/management/update';

const Admin = (): React.JSX.Element => {
    return (
        <div className="w-full ">
            <Header hasBack={true} title={'Edit Employee'} />
            <ContentBody>
                <UpdateEmployee />
            </ContentBody>
        </div>
    );
};

export default Admin;
