import { useAuth } from '@llh/hooks';
import { ChevronDown } from 'lucide-react';
import React from 'react';
import { FaUserLarge } from 'react-icons/fa6';

const Navbar = ({}: { isOpen: boolean; mdScreen: boolean }) => {
    const { authData } = useAuth();

    return (
        <div className="shadow-xs fixed left-0 right-0 z-30 transition-all inset-x-0 dark:bg-blacky dark:border-b h-12 border-white/10 bg-white/75 backdrop-blur-xl">
            <section className="flex h-full items-center justify-end px-8">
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
