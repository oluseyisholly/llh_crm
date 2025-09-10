// GeneralLayout.tsx
/** @format */
'use client';

import Navbar from '@llh/components/navbar';
import SideBarScreen from '@llh/components/sidebar';
import SidebarToggle from '@llh/components/sidebarToggle/SideBartoggle';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useMediaQuery } from 'react-responsive';

const GeneralLayout = ({ children }: { children: React.ReactNode }) => {
    const isMobile = useMediaQuery({ maxWidth: 640 });
    const isTablet = useMediaQuery({ minWidth: 641, maxWidth: 1024 });
    const isDesktop = useMediaQuery({ minWidth: 1025 });

    // Initialize sidebar state based on screen size
    const [isOpen, setIsOpen] = useState(isDesktop);

    // Update sidebar state when screen size changes
    useEffect(() => {
        if (isDesktop) {
            setIsOpen(true);
        } else if (isMobile || isTablet) {
            setIsOpen(false);
        }
    }, [isMobile, isTablet, isDesktop]);

    return (
        <div className="flex w-full bg-white relative">
            {/* Sidebar */}
            <SideBarScreen setIsOpen={setIsOpen} isOpen={isOpen} isMobile={isMobile} />

                
            {/* Toggle button for mobile and tablet */}
            {isMobile && <SidebarToggle onToggle={() => setIsOpen(!isOpen)} isOpen={isOpen} isMobile={isMobile} />}

            {/* Overlay for mobile */}
            {isMobile && isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.5 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed inset-0 bg-black z-40"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Main content */}
            <div
                className={`transition-all duration-300 ${
                    isOpen && !isMobile ? 'ml-[15rem]' : isTablet ? 'ml-[4rem]' : 'ml-0'
                } overflow-x-hidden w-full relative ${isOpen ? 'z-30' : ' z-20'}`}
            >
                <Navbar isOpen={isOpen} mdScreen={isTablet} />

                <div className={`mx-auto   pb-10 overflow-y-auto h-screen pt-20 bg-[#FAFFFF]`}>
                    {children}
                </div>

                {/* <div className="px-4 pb-10 overflow-y-auto h-screen pt-20 bg-[#dff1f178]">{children}</div> */}
            </div>
        </div>
    );
};

export default GeneralLayout;
