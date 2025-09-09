'use client';

import BackButton from '@llh/components/general/backbutton';
import React from 'react';
import { CustomButton } from './CustomButton';
import { useRouter } from 'next/navigation';

const Header = ({ hasBack = false, title, pageUrl ='', buttonName= '' }) => {
    const router = useRouter();
    const handleNavigation = () => {
        router.push(pageUrl);
    };

    return (
        <main>
            <section className={`flex ${hasBack ? 'bg-white' : ''} px-[5px]  lg:px-[70px] items-center justify-between py-[22px]`}>
                <div className="flex items-center gap-[16px]">
                    {hasBack && <BackButton isArrow={true} isBadge={false} />}
                    <h1 className="text-2xl font-semibold">{title}</h1>
                </div>
                {pageUrl && <CustomButton size = {'md'} variant={'outline'} onClick={() => handleNavigation()}>{buttonName}</CustomButton>}
            </section>
        </main>
    );
};

export default Header;
