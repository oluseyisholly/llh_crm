'use client';

import { districts, properties } from '@llh/_shared/_utils/data';
import TabNavigation from '@llh/components/general/_component/TabNavigation';
import { District, Filters, Property, statProp } from '@llh/components/general/_component/types/property';
import InventoryView from '@llh/components/general/_component/views/InventoryView';
import OffersView from '@llh/components/general/_component/views/OffersView';
import PropertiesView from '@llh/components/general/_component/views/PropertiesView';
import SubDistrictView from '@llh/components/general/_component/views/SubDistrictView';
import { useFindAllPlotsQuery } from '@llh/services/plot';
import { Card, CardContent, CardHeader, CardTitle } from '@packages/card';
import { IconLoader2 } from '@tabler/icons-react';
import { useState } from 'react';

export default function PropertyManagementPage() {
    const {
        data: plotsData,
        isLoading,
        isError
    } = useFindAllPlotsQuery({
        status: 'available'
        // limit: 10,
        // page: 1
    });

    const plotStat: statProp[] = [
        {
            id: '1',
            title: 'Total Square Meters',
            total: isError ? 715000 : (plotsData?.data.totalCount as number) || 715000
        },
        { id: '2', title: 'Available Square Meters', total: isError ? 625000 : 625000 },
        { id: '3', title: 'Sold Plots', total: isError ? 100 : 100 }
    ];

    const [activeTab, setActiveTab] = useState('Inventory');
    const [currentPage, setCurrentPage] = useState(1);
    const [filters, setFilters] = useState<Filters>({
        phase: '',
        district: '',
        landUse: '',
        density: '',
        preference: ''
    });

    const itemsPerPage = 6;

    const handleFilterChange = (key: keyof Filters, value: string) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
        setCurrentPage(1); // Reset to first page when filters change
    };

    const renderActiveView = () => {
        switch (activeTab) {
            case 'Inventory':
                return <InventoryView districts={districts} filters={filters} onFilterChange={handleFilterChange} />;
            case 'Properties':
                return (
                    <PropertiesView
                        properties={properties}
                        filters={filters}
                        currentPage={currentPage}
                        itemsPerPage={itemsPerPage}
                        onFilterChange={handleFilterChange}
                        onPageChange={setCurrentPage}
                    />
                );
            // case 'SubDistrict':
            //     return selectedDistrict ? (
            //         <SubDistrictView
            //             selectedDistrict={selectedDistrict}
            //             properties={properties}
            //             filters={filters}
            //             currentPage={currentPage}
            //             itemsPerPage={itemsPerPage}
            //             onBack={handleBackToInventory}
            //             onFilterChange={handleFilterChange}
            //         />
            //     ) : null;
            case 'Offers':
                return <OffersView />;
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="py-5 ps-10">
                <p className="text-3xl font-semibold">Plots</p>
            </div>
            <section className="grid mt-4  grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {plotStat.map((stat) => {
                    return (
                        <div key={stat.id} className="rounded-xl border-gray-100">
                            <Card className="rounded-xl  dark:border-white/5 bg-card text-card-foreground border-1 border-[#EDEFF3] transition-all duration-300 ease-in-out transform-gpu hover:scale-95">
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-2xl">{stat.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-4xl font-bold">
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
            <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {activeTab !== 'SubDistrict' && <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />}

                {renderActiveView()}
            </div>
        </div>
    );
}
