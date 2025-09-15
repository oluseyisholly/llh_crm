'use client';

import TabNavigation from '@llh/components/general/_component/TabNavigation';
import { useState } from 'react';
import RequestCardedTable from './requests/cardedTable';
import AdminCardedTable from './cardedTable';
import { actionKeys, findAction, ModuleKeys } from '@llh/utils/permissions';
import { useAppDispatch, useAppSelector } from '@llh/redux/store';
import { setadminTabValue } from '@llh/redux/slices/adminTab';

export default function ManagementCardedTable() {
    const { permission: permissionData, adminTab } = useAppSelector((state) => state);
    const canViewAdmin = findAction(ModuleKeys.admin, actionKeys.canView, permissionData);

    const dispatch = useAppDispatch();

    // const [activeTab, setActiveTab] = useState('employee');

    const setActiveTab = (data: string) => {
        dispatch(setadminTabValue({activeTab:data}));
    };

    const renderActiveView = () => {
        switch (adminTab.activeTab) {
            case 'employee':
                return <AdminCardedTable />;
            case 'requests':
                return <RequestCardedTable />;
            default:
                return null;
        }
    };

    return (
        <div className="w-full mx-auto  py-8">
            {canViewAdmin ? (
                <>
                    <TabNavigation
                        activeTab={adminTab.activeTab}
                        onTabChange={setActiveTab}
                        tabs={['employee', 'requests']}
                    />
                    {renderActiveView()}
                </>
            ) : (
                <RequestCardedTable />
            )}
        </div>
    );
}
