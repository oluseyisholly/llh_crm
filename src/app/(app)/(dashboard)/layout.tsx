/** @format */
'use client';

import Navbar from '@llh/components/navbar';
import SideBarScreen from '@llh/components/sidebar';
import useWindowSize from '@llh/hooks/useWindow';
import React, { useState } from 'react';

const GeneralLayout = ({ children }: { children: React.ReactNode }) => {
    const { width } = useWindowSize();
    const isTab = width !== undefined && width <= 768;
    const [isOpen, setIsOpen] = useState(!isTab);
    const mdScreen = width !== undefined && width <= 865;

    return (
        <div className="flex w-full bg-white ">
            {!mdScreen && (
                <div>
                    <SideBarScreen setIsOpen={setIsOpen} isOpen={isOpen} isTab={isTab} />
                </div>
            )}{' '}
            <div className={`${mdScreen ? 'w-full' : isOpen ? 'ml-[15rem]' : 'ml-[4rem]'} w-full`}>
                <Navbar isOpen={isOpen} mdScreen={mdScreen} />

                <div className={`max-w-screen-custom mx-auto px-4  pb-10 overflow-y-auto  h-screen pt-20 bg-[#FAFFFF]`}>
                    {children}
                </div>
            </div>
        </div>
    );
};

export default GeneralLayout;
