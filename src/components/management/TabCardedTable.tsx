'use client';

import TabNavigation from '@llh/components/general/_component/TabNavigation';
import RequestCardedTable from './requests/cardedTable';
import AdminCardedTable from './cardedTable';
import { useAppDispatch, useAppSelector } from '@llh/redux/store';
import { setadminTabValue } from '@llh/redux/slices/adminTab';
import { actionKeys, findAction, ModuleKeys } from '@llh/utils/permissions';
import { useState } from 'react';
import AgentProfile from '../agent/viewAgent/profile';

export default function ManagementCardedTable() {
    const { permission: permissionData, adminTab, auth } = useAppSelector((state) => state);
    const canViewAdmin = findAction(ModuleKeys.admin, actionKeys.canView, permissionData);

    const [agentTab, setAgentTab] = useState("profile");

    const dispatch = useAppDispatch();

    const setActiveTab = (data: string) => {
        dispatch(setadminTabValue({ activeTab: data }));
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

    const renderActiveAgentView = () => {
        switch (agentTab) {
            case 'profile':
                return <AgentProfile agent={auth?.authData as any} />;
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
                <>
                <TabNavigation
                        activeTab={"profile"}
                        onTabChange={setAgentTab}
                        tabs={['profile', 'requests']}
                    />
                    {renderActiveAgentView()}
                </>
            )}
        </div>
    );
}
