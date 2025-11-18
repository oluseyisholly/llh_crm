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
            <section className={`flex ${hasBack ? 'bg-white' : ''} px-[5px] dark:bg-blacky dark:border-b  bg-white/75 backdrop-blur-xl  lg:px-[70px] items-center justify-between py-[22px]`}>
                <div className="flex items-center gap-[16px]">
                    {hasBack && <BackButton isArrow={true} isBadge={false} />}
                    <div>
                    <h1 className=" text-2xl font-black ">{title}</h1>
                    {subTitle}
                    </div>
                </div>
                {pageUrl ? <CustomButton size = {'md'} variant={'outline'} onClick={() => handleNavigation()}>{buttonName}</CustomButton> : extraTitle && <>{extraTitle}</>}
            </section>
        </main>
    );
};

export default Header;
