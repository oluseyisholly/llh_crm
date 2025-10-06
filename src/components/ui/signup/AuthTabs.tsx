import React from 'react';
import { cn } from '@packages/utils/cn';

interface AuthTabsProps {
    activeTab: 'individual' | 'business';
    onTabChange: (tab: 'individual' | 'business') => void;
}

const AuthTabs: React.FC<AuthTabsProps> = ({ activeTab, onTabChange }) => {
    return (
        <div className="flex p-1 mb-6">
            <button
                type="button"
                className={cn(
                    'flex-1 px-4 py-3 text-sm font-medium transition-all',
                    activeTab === 'individual'
                        ? 'border-b-2 border-[#008080] text-[#008080]'
                        : 'text-gray-600 hover:text-gray-800'
                )}
                onClick={() => onTabChange('individual')}
            >
                Individual
            </button>
            <button
                type="button"
                className={cn(
                    'flex-1 px-4 py-3 text-sm font-medium transition-all',
                    activeTab === 'business'
                        ? 'border-b-2 border-[#008080] text-[#008080]'
                        : 'text-gray-600 hover:text-gray-800'
                )}
                onClick={() => onTabChange('business')}
            >
                Business
            </button>
        </div>
    );
};

export { AuthTabs };
