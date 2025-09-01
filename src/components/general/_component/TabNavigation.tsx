'use client';
import { setActiveTab } from '@llh/redux/slices/plot';
import { useAppDispatch } from '@llh/redux/store';
import React from 'react';

interface TabNavigationProps {
    activeTab: string;
    // onTabChange: (tab: string) => void;
}

export default function TabNavigation({ activeTab }: TabNavigationProps) {
    const dispatch = useAppDispatch();
    const tabs = ['Inventory', 'Properties', 'Offers'];

    return (
        <div className="border-b border-gray-200 mb-6">
            <div className="flex">
                {tabs.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => dispatch(setActiveTab(tab))}
                        className={`py-3 px-10 border-b-2 font-medium text-sm transition-colors ${
                            activeTab === tab
                                ? 'border-teal-500 text-teal-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                        }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>
        </div>
    );
}
