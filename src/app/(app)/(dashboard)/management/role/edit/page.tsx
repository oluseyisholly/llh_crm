'use client';
import Header from '@llh/components/general/_component/header';
import React from 'react';
import ContentBody from '../../../body';
import EditRole from '@llh/components/management/role/editRole';

const Role = (): React.JSX.Element => {
    return (
        <div className="w-full ">
            <Header hasBack={true} title={'Edit  Role'} />
            <ContentBody>
                <EditRole />
            </ContentBody>
        </div>
    );
};

export default Role;
