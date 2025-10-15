"use client";
import Header from '@llh/components/general/_component/header';
import React from 'react';
import { useAppSelector } from '@llh/redux/store';
import ContentBody from '../../body';
import ViewEmployeeDetails from '@llh/components/management/view';

const View = (): React.JSX.Element => {
    const { admin: adminData } = useAppSelector((state) => state as any);
    const viewedRoleName = (adminData?.roleData?.name || '').toLowerCase();
    const isAgent = viewedRoleName.includes('agent');

    return (
        <div className="w-full ">
            <Header
                hasBack={true}
                title={isAgent ? 'Agent Details' : 'Employee Details'}
                pageUrl={'/management/edit-employee'}
                buttonName={'Edit Profile'}
            />
            <ContentBody>
                <ViewEmployeeDetails />
            </ContentBody>
        </div>
    );
};

export default View;
