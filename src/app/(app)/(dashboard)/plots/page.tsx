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
import { Card, CardContent, CardHeader, CardTitle } from '@packages/card';
import { IconLoader2 } from '@tabler/icons-react';
import { useState } from 'react';

export default function PropertyManagementPage() {
    const { data: totalData, isLoading, isError } = useGetTotalsQuery({});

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

    const renderActiveView = () => {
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

    return (
        <div className="min-h-screen px-[5px]  lg:px-[70px] ">
            <div className="py-5 ">
                <p className="text-2xl font-semibold">Plots</p>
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
                    <TabNavigation activeTab={activeTab} tabs={tabs} onTabChange={(tab) => dispatch(setActiveTab(tab))} />
                )}
                <div className=" w-full mx-auto p  py-8">{renderActiveView()}</div>
            </div>
        </div>
    );
}
