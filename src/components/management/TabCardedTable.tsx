'use client';

import TabNavigation from '@llh/components/general/_component/TabNavigation';
import { useAppSelector } from '@llh/redux/store';
import { actionKeys, findAction, ModuleKeys } from '@llh/utils/permissions';
import { useState } from 'react';
import AdminCardedTable from './cardedTable';
import RequestCardedTable from './requests/cardedTable';

export default function ManagementCardedTable() {
    const permissionData = useAppSelector((state) => state.permission);
    const canViewAdmin = findAction(ModuleKeys.admin, actionKeys.canView, permissionData);

    console.log('can view admin', canViewAdmin);

    const [activeTab, setActiveTab] = useState('employee');

    const renderActiveView = () => {
        switch (activeTab) {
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
                    <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} tabs={['employee', 'requests']} />
                    {renderActiveView()}
                </>
            ) : (
                <RequestCardedTable />
            )}
        </div>
    );
}
