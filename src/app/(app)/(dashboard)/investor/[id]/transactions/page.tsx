'use client';
import Navigation from '@llh/components/general/navigation';
import Transactions from '@llh/components/general/transactions';
import { GoArrowLeft } from 'react-icons/go';
import VerificationStatus, { Verification } from '@llh/components/general/verification-status';
import { useSearchParams, useRouter, useParams } from 'next/navigation';
import TabsNav from '@llh/components/_shared/TabsNav';

type navlinktype = {
    name: string;
    path: string;
};

const navlinks: navlinktype[] = [
    { name: 'Properties', path: '/investor/properties' },
    { name: 'Profile', path: '/investor/profile' },
    { name: 'KYC', path: '/investor/kyc' },
    { name: 'Transactions', path: '/investor/transactions' }
];

export default function Page() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const profileName = searchParams.get('profilename') || 'Olu Martins';
    const status = searchParams.get('status') || 'verified';

    const { id } = useParams();

    return (
        <div className="">
            <section className="max-w-[1153px] mx-auto min-h-[85px] px-4 [@media(min-width:680px)]:pl-[45px] sm:pl-[78px]">
                <div
                    onClick={() => {
                        router.back();
                    }}
                    className="cursor-pointer h-[85px] flex items-center gap-4 sm:text-[20px] font-inter font-medium"
                >
                    <GoArrowLeft className="text-[20px] font-bold" />
                    <div className="text-lg font-semibold">{profileName}</div>
                    <VerificationStatus status={status as Verification} />
                </div>

                <TabsNav id={id as string} />

                <div className="mt-[26px]">
                    <Transactions />
                </div>
            </section>
        </div>
    );
}
