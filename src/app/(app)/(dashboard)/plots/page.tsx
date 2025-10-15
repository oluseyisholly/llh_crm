'use client';

import { properties } from '@llh/_shared/_utils/data';
import TabNavigation from '@llh/components/general/_component/TabNavigation';
import { Filters, statProp } from '@llh/components/general/_component/types/property';
import InventoryView from '@llh/components/general/_component/views/InventoryView';
import OffersView from '@llh/components/general/_component/views/OffersView';
import PropertiesView from '@llh/components/general/_component/views/PropertiesView';
import { setActiveTab } from '@llh/redux/slices/plot';
import { useAppDispatch, useAppSelector } from '@llh/redux/store';
import { useGetTotalsQuery } from '@llh/services/plot';
import { actionKeys, findAction, ModuleKeys } from '@llh/utils/permissions';
import { Card, CardContent, CardHeader, CardTitle } from '@packages/card';
import { IconLoader2 } from '@tabler/icons-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function PropertyManagementPage() {
    const { data: totalData, isLoading, isError } = useGetTotalsQuery({});
    const permissionData = useAppSelector((state) => state.permission);
    const { auth } = useAppSelector((state) => state);
    // console.log({ permissionData });
    const canCreatePlot = findAction(ModuleKeys.plot, actionKeys.canCreate, permissionData);
    // console.log({ canCreatePlot });

    const tabs = ['Inventory', 'Properties', 'Offers'];
    const dispatch = useAppDispatch();

    const plotStat: statProp[] = [
        {
            id: '1',
            title: 'Total Square Meters',
            total: isError ? 'N/A' : (totalData?.data?.totalSquareMeters as number)
        },
        {
            id: '2',
            title: 'Available Square Meters',
            total: isError ? 625000 : (totalData?.data?.availableSquareMetre as number)
        },
        { id: '3', title: 'Sold Plots', total: isError ? 'N/A' : (totalData?.data?.soldPlots as number) }
    ];

    // const [activeTab, setActiveTab] = useState('Inventory');
    const activeTab = useAppSelector((state) => state.plot.activeTab);
    const [currentPage, setCurrentPage] = useState(1);
    const [filters, setFilters] = useState<Filters>({
        phase: '',
        landUse: '',
        density: '',
        preference: ''
    });
    const [propertiesFilters, setPropertiesFilters] = useState<Filters>({
        phase: '',
        district: '',
        landUse: '',
        density: '',
        preference: ''
    });

    const itemsPerPage = 6;

    const handleFilterChange = (key: keyof Filters, value: string, tab: string) => {
        if (tab === 'Inventory') {
            setFilters((prev) => ({ ...prev, [key]: value }));
        } else if (tab === 'Properties') {
            setPropertiesFilters((prev) => ({ ...prev, [key]: value }));
        }
        setCurrentPage(1); // Reset to first page when filters change
    };

    // Agent-only iframe view: send agent id and token to investor app /home
    const roleName = (auth?.authData?.roleData?.name || '').toLowerCase();
    const isAgent = roleName.includes('agent');
    const investorAppUrl = process.env.NEXT_PUBLIC_INVESTOR_APP_URL || 'http://localhost:3000';
    const fallbackAgentId = (process.env.NEXT_PUBLIC_IFRAME_AGENT_ID || '') as string;
    const agentId = (auth?.authData?.id as string) || fallbackAgentId;
    const token = typeof window !== 'undefined' ? (localStorage.getItem('llh-tk') || '') : '';
    // Build iframe URL succinctly
    const url = new URL('/home', investorAppUrl);
    if (agentId) url.searchParams.set('agent', agentId);
    if (token) url.searchParams.set('token', token);
    const iframeSrc = url.toString();

 
    const renderActiveView = () => {
        if (isAgent) {
            return (
                <div className="w-full">
                    <div className="rounded-lg overflow-hidden border border-gray-200">
                        <iframe
                            src={iframeSrc}
                            title="Investor Home"
                            className="w-full min-h-[700px]"
                            sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-top-navigation"
                        />
                    </div>
                </div>
            );
        }
        switch (activeTab) {
            case 'Inventory':
                return <InventoryView filters={filters} onFilterChange={handleFilterChange} />;
            case 'Properties':
                return (
                    <PropertiesView
                        properties={properties}
                        filters={propertiesFilters}
                        currentPage={currentPage}
                        itemsPerPage={itemsPerPage}
                        onFilterChange={handleFilterChange}
                        onPageChange={setCurrentPage}
                    />
                );

            case 'Offers':
                return <OffersView />;
            default:
                return null;
        }
    };
    const router = useRouter();
    const toForm = (buttonType: string) => {
        if (buttonType === 'district') {
            router.push('/plots/create-district/step-1');
            return;
        }
        router.push('/plots/manage-phase');
    };

    // Full-screen iframe view for agents (no tabs or stats)
    if (isAgent) {
        return (
            <div className="min-h-screen">
                <div className="w-full border-b border-gray-200">
                    <div className="py-3 px-4">
                        <p className="text-2xl font-bold">Plots</p>
                    </div>
                </div>
                <iframe
                    src={iframeSrc}
                    title="Investor Home"
                    className="w-full"
                    style={{ minHeight: 'calc(100vh - 56px)' }}
                    sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-top-navigation"
                />
            </div>
        );
    }

    return (
        <div className="min-h-screen px-[5px]  lg:px-[40px]">
            <div className="py-5 flex items-center justify-between ">
                <p className="text-3xl font-black">Plots</p>
                {canCreatePlot && (
                    <div className="flex justify-end gap-x-3 w-[50%]">
                        <button
                            onClick={() => toForm('phase')}
                            className="border-[#008080] cursor-pointer rounded border w-full  max-w-[170px] py-3 text-xl hover:border-[#006666] hover:border-2"
                        >
                            Manage Phase
                        </button>

                        <button
                            onClick={() => toForm('district')}
                            className="bg-[#008080] cursor-pointer w-full rounded max-w-[170px] text-white px-10 py-3 text-xl hover:bg-[#006666]"
                        >
                            Add District
                        </button>
                    </div>
                )}
            </div>
            <section className="grid mt-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {plotStat.map((stat) => {
                    return (
                        <div key={stat.id} className="rounded-xl border-gray-100 ">
                            <Card className="rounded-xl h-[144px] shadow  dark:border-white/5 bg-card text-card-foreground border-1 border-[#EDEFF3] transition-all duration-300 ease-in-out transform-gpu hover:scale-95">
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-base">{stat.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-[32px] font-semibold">
                                        {isLoading ? (
                                            <IconLoader2 className="mr-2 h-10 w-10 animate-spin" />
                                        ) : (
                                            stat.total?.toLocaleString()
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    );
                })}
            </section>
            <div className="mt-8">
                {activeTab !== 'SubDistrict' && (
                    <TabNavigation
                        activeTab={activeTab}
                        tabs={tabs}
                        onTabChange={(tab) => dispatch(setActiveTab(tab))}
                    />
                )}
                <div className=" w-full mx-auto p  py-8">{renderActiveView()}</div>
            </div>
        </div>
    );
}
