import Link from 'next/link';
import { usePathname } from 'next/navigation';

type tab = {
    id: string;
    name: string;
    label: string;
};

const tabs: tab[] = [
    { id: '1', name: 'Properties', label: 'Properties' },
    { id: '2', name: 'Profile', label: 'Profile' },
    { id: '3', name: 'KYC', label: 'KYC' },
    { id: '4', name: 'Transactions', label: 'Transactions' }
];

const TabsNav = ({ id, style }: { id: string; style?: string }) => {
    const pathname = usePathname();
    return (
        <div className={style}>
            <div className="min-h-[85px] flex items-center gap-4 sm:text-[20px] font-inter font-medium">
                <ul className="flex flex-wrap gap-5">
                    {tabs.map((link) => {
                        const path = `/investor/${id}/${link.name.toLowerCase()}`;
                        const isActive = pathname === path;
                        return (
                            <li
                                className={`${
                                    isActive ? 'border-b-2  border-Green_primary' : ''
                                } text-[18px] px-5 pb-3`}
                                key={link.name}
                            >
                                <Link href={path}>{link.name}</Link>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
};

export default TabsNav;
