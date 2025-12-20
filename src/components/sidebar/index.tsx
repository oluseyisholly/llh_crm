// SideBarScreen.tsx
/** @format */
'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useMediaQuery } from 'react-responsive';
import { navigationOptions } from '@llh/_shared/mockdata';
import { useAuth } from '@llh/hooks/auth';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@packages/tooltip';
import { Label } from '@packages/label';
import { filterNavActions } from '@llh/utils/permissions';
import { useAppSelector } from '@llh/redux/store';

type Props = {
    setIsOpen: (open: boolean) => void;
    isOpen: boolean;
    isMobile: boolean; // true for <= 640
};

const SideBarScreen = ({ isOpen, isMobile, setIsOpen }: Props) => {
    const [activeTab, setActiveTab] = useState<string>('1');
    const { handleLogout } = useAuth();
    const permissionData = useAppSelector((state) => state.permission);
    const { auth } = useAppSelector((state) => state);
    const roleName = (auth?.authData?.roleData?.name || '').toLowerCase();
    const isAgent = roleName.includes('agent');

    const isTablet = useMediaQuery({ minWidth: 641, maxWidth: 1024 });
    const isDesktop = useMediaQuery({ minWidth: 1025 });

    console.log({ auth });

    // On mobile: slide in/out; On desktop/tablet: width-collapsible
    const variants = useMemo(() => {
        if (isMobile) {
            return {
                open: {
                    x: 0,
                    transition: { type: 'spring' as const, damping: 25, stiffness: 240 }
                },
                closed: {
                    x: '-100%',
                    transition: { type: 'spring' as const, damping: 25, stiffness: 240 }
                }
            };
        }
        return {
            open: {
                width: '15rem',
                transition: { type: 'spring' as const, damping: 25, stiffness: 120 }
            },
            closed: {
                width: '4rem',
                transition: { type: 'spring' as const, damping: 25, stiffness: 120 }
            }
        };
    }, [isMobile]);

    const handleTabClick = (tabId: string) => {
        setActiveTab(tabId);
        if (isMobile) setIsOpen(false); // auto-close drawer on mobile
    };

    // Show expanded content when sidebar is open OR on desktop (always expanded)
    const showExpanded = isOpen || isDesktop;

    return (
        <motion.aside
            variants={variants}
            animate={isOpen ? 'open' : 'closed'}
            initial={false}
            className={`fixed left-0 top-0   flex flex-col h-full ${
                isOpen ? 'z-50' : ' z-20'
            } bg-white border-r border-gray-200`}
            //   animate={{
            //     left: isOpen && isMobile ? '15rem' : '0rem' // slide with sidebar
            // }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            style={isMobile ? { width: '15rem' } : { width: isOpen ? '15rem' : '4rem' }}
        >
            {/* Header */}
            <div className={` ${showExpanded ? 'px-0' : 'px-0'}`}>
                {showExpanded ? (
                    <div className="flex pt-5 ps-2 items-center">
                        {/* <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                            <div className="w-4 h-4 bg-white rounded-sm" />
                        </div> */}
                        {isOpen && (
                            <Image
                                src="/images/lagoon.svg"
                                width={40}
                                height={40}
                                alt="Logout"
                                className="p-2 rounded-md"
                            />
                        )}
                        <span className="text-xl font-semibold text-gray-800">Ikoyi Lagoons</span>
                    </div>
                ) : (
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                        <div className="w-4 h-4 bg-white rounded-sm" />
                    </div>
                )}
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto py-4 mt-5 relative">
                <ul className={`space-y-1 ${showExpanded ? 'px-3' : 'px-2 mt-10'}`}>
                    {filterNavActions(navigationOptions(auth), permissionData)
                        .filter((data) => {
                            if (!isAgent) {
                                // For admins: exclude the agent-specific Investors entry (id: '3')
                                return data.id !== '3';
                            }
                            // For agents: only Dashboard, Investors (agent-specific, id: '3'), Management
                            // Exclude the admin Investors entry (id: '2')
                            return ['Dashboard', 'Investors', 'Admin'].includes(data.title) && data.id !== '2';
                        })
                        .map((data, index) => (
                            <li key={data.id} className={`w-full tour-step-${index + 1}`}>
                                <Link
                                    href={
                                        isAgent && data.title === 'Dashboard'
                                            ? `/agent/${auth?.authData?.id}`
                                            : isAgent && data.title === 'Investors'
                                            ? `/agent/${auth?.authData?.id}/investors`
                                            : data.href
                                    }
                                    passHref
                                >
                                    <div
                                        onClick={() => handleTabClick(data.id)}
                                        className={`
                    relative flex items-center h-12 transition-all duration-200 cursor-pointer group
                    ${showExpanded ? 'px-4 justify-start space-x-3' : 'px-0 justify-center'}
                    ${
                        activeTab === data.id
                            ? 'bg-teal-50 text-teal-600'
                            : 'text-gray-500 hover:bg-teal-50 hover:text-gray-700'
                    }
                    ${data.id === '9' ? 'mt-8' : ''}
                  `}
                                    >
                                        {showExpanded ? (
                                            <>
                                                <div
                                                    className={`text-xl ${
                                                        activeTab === data.id ? 'text-teal-600' : 'text-gray-400'
                                                    }`}
                                                >
                                                    {data.icon}
                                                </div>
                                                <span className="text-lg font-medium whitespace-nowrap">
                                                    {data.title}
                                                </span>
                                            </>
                                        ) : (
                                            // Show tooltip for both tablet and desktop when collapsed
                                            (isTablet || isDesktop) && (
                                                <TooltipProvider delayDuration={100}>
                                                    <Tooltip>
                                                        <TooltipTrigger asChild>
                                                            <div
                                                                className={`text-xl p-2 rounded-md fixed  z-50 ${
                                                                    activeTab === data.id
                                                                        ? 'text-teal-600'
                                                                        : 'text-gray-400'
                                                                }`}
                                                            >
                                                                {data.icon}
                                                            </div>
                                                        </TooltipTrigger>
                                                        <TooltipContent side="right" className="ml-[-5px] z-50">
                                                            <Label className="text-sm hidden font-medium fixed z-50">
                                                                {data.title}
                                                            </Label>
                                                        </TooltipContent>
                                                    </Tooltip>
                                                </TooltipProvider>
                                            )
                                        )}
                                    </div>
                                </Link>
                            </li>
                        ))}
                </ul>
            </div>

            {/* Bottom */}
            <div className="border-t border-gray-100 py-4">
                {/* Logout */}
                <div className={`${showExpanded ? 'px-3' : 'px-2'} mb-4`}>
                    <div
                        onClick={() => {
                            handleLogout();
                            if (isMobile) setIsOpen(false);
                        }}
                        className={`
              flex items-center h-12 rounded-lg cursor-pointer transition-all duration-200 hover:bg-red-50 hover:text-red-600
              ${showExpanded ? 'px-4 justify-start space-x-3' : 'justify-center'}
            `}
                    >
                        {showExpanded ? (
                            <div className="flex gap-3 cursor-pointer">
                                <Image src="/images/logout.png" width={20} height={20} alt="Logout" />
                                <p className="text-lg font-medium">Logout</p>
                            </div>
                        ) : (
                            <div className="relative group">
                                <Image
                                    src="/images/logout.png"
                                    width={100}
                                    height={100}
                                    alt="Logout"
                                    className="p-2 rounded-md"
                                />
                                <div className="absolute left-12 top-1/2 -translate-y-1/2 ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
                                    Logout
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Company Logo */}
                <div className={`${showExpanded ? 'px-6' : 'px-2'}`}>
                    {showExpanded ? (
                        <div className="flex  space-x-2">
                            <Image
                                src={'/images/llh-logo.png'}
                                width={70}
                                height={70}
                                alt=" Logo"
                                className={`relative z-50`}
                            />
                            {/* <span className={`text-sm ${isTablet && !isOpen && 'hidden'} text-[#414141] font-semibold`}>
                                Ikoyi Lagoons
                            </span> */}
                        </div>
                    ) : (
                        // <Logo width={32} height={32} />
                        <div className="flex  flex-col">
                            <Image
                                src={'/images/llh-logo.png'}
                                width={80}
                                height={80}
                                alt=" Logo"
                                className={`relative z-50`}
                            />
                            {/* <span className={`text-sm text-center text-[#414141] font-semibold`}>Ikoyi Lagoons</span> */}
                        </div>
                    )}
                </div>
            </div>
        </motion.aside>
    );
};

export default SideBarScreen;
