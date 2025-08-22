'use client';
import React from 'react';

interface TabNavigationProps {
    activeTab: string;
    onTabChange: (tab: string) => void;
}

export default function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
    const tabs = ['Inventory', 'Properties', 'Offers'];

    return (
        <div className="border-b border-gray-200 mb-6">
            <div className="flex">
                {tabs.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => onTabChange(tab)}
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
