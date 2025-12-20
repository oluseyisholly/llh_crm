'use client';
import BackButton from '@llh/components/general/backbutton';
import React from 'react';
import { CustomButton } from './CustomButton';
import { useRouter } from 'next/navigation';

const Header = ({ hasBack = false, title, subTitle = <></>, extraTitle = <></>, pageUrl ='', buttonName= '' }) => {
    const router = useRouter();
    const handleNavigation = () => {
        router.push(pageUrl);
    };

    return (
        <main>
            <section className={`flex flex-col sm:flex-row ${hasBack ? 'bg-white' : ''} px-4 sm:px-6 dark:bg-blacky dark:border-b  bg-white/75 backdrop-blur-xl  lg:px-12 xl:px-16 items-start sm:items-center justify-between gap-3 sm:gap-0 py-4 sm:py-[22px]`}>
                <div className="flex items-center gap-2 sm:gap-[16px] flex-1 min-w-0">
                    {hasBack && <BackButton isArrow={true} isBadge={false} />}
                    <div className="min-w-0 flex-1">
                    <h1 className="text-lg sm:text-xl lg:text-2xl font-black truncate">{title}</h1>
                    {subTitle}
                    </div>
                </div>
                {pageUrl ? <CustomButton size = {'md'} variant={'outline'} onClick={() => handleNavigation()}>{buttonName}</CustomButton> : extraTitle && <>{extraTitle}</>}
            </section>
        </main>
    );
};

export default Header;
