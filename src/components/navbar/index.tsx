import { useAuth } from '@llh/hooks';
import { ChevronDown } from 'lucide-react';
import React from 'react';
import { FaUserLarge } from 'react-icons/fa6';
import Image from 'next/image';

const Navbar = ({}: { isOpen: boolean; mdScreen: boolean }) => {
    const { authData } = useAuth();

    return (
        <div className="  fixed left-0 right-0 z-50 transition-all inset-x-0 dark:bg-blacky dark:border-b h-20  bg-white/75 backdrop-blur-xl">
            <section className="flex h-full items-center justify-between pr-8 pl-0 md:pl-4">
                <Image src={'/images/llh-logo.png'} width={100} height={100} alt=" Logo" className={`relative z-50`} />
                <div className="flex items-center gap-x-2">
                    <FaUserLarge color="#799EFF" size={20} />
                    <p className="text-sm">
                        {' '}
                        {authData?.firstName} {authData?.lastName}
                    </p>
                    <ChevronDown />
                </div>
            </section>
        </div>
    );
};

export default Navbar;
