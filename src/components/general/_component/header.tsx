import BackButton from '@llh/components/general/backbutton';
import Form from '@llh/components/management/role/form';
import React from 'react';

const Header = ({ hasBack = false, title }) => {
    return (
        <main>
            <section className={`flex ${hasBack ? 'bg-white' : ''} px-[78px]  items-center gap-[16px] py-[42px]`}>
                {hasBack && <BackButton isArrow={true} isBadge={false} />}
                <h1 className="text-2xl font-semibold">{title}</h1>
            </section>  
        </main>
    );
};

export default Header;
