'use client';

import InvestorTable from '@llh/components/investor/table/investor-table';
import { useRouter } from 'next/navigation';
import { useInvestor } from '@llh/hooks';
import { InvestorNameSpace } from '@llh/_shared/namespace/investor';

type statProp = {
    id: string;
    title: string;
    total: number;
};

const Page = () => {
    const router = useRouter();

    const { findAllInvestorsLoading, findAllInvestorsResponse } = useInvestor({ callInvestors: true });
    const { getInvestorCount } = useInvestor({ callInvestorCount: true });

    const investors = findAllInvestorsResponse?.data.edges?.map((investor: InvestorNameSpace.Investor) => ({
        investorName: `${investor.firstName} ${investor.lastName}`,
        phone: investor.phoneNumber,
        date: investor.createdAt,
        accountNumber: investor?.meta?.accountNumber,
        agentName: investor?.meta?.agentName,
        ...investor,
        status: investor.status || 'Null'
    }));
    const handleOnAddInvestor = () => {
        router.push('/investor/add');
    };

    const handleOnViewInvestor = (investor: InvestorNameSpace.Investor) => {
        router.push(`/investor/${investor.id}/profile`);
    };

    const investorsStat: statProp[] = [
        { id: '1', title: 'Total Investors', total: getInvestorCount?.data?.total || 0 },
        { id: '2', title: 'Default Investors', total: 0 },
        { id: '3', title: 'Active Investors', total: getInvestorCount?.data?.active || 0},
        { id: '4', title: 'Inactive Investors', total: getInvestorCount?.data?.inactive || 0}
    ];

    return (
        <div className="w-full font-inter">
            <section className="w-full max-w-[1153px] mx-auto px-4 [@media(min-width:680px)]:pl-[45px] sm:pl-[78px] ">
                <div className="w-full sm:max-w-[997px] py-6 h-[96px] flex items-center justify-between flex-wrap gap-2 ">
                    <h1 className="text-2xl font-semibold leading-8">Investors</h1>
                </div>
                <div className="sm:max-w-[997px] flex mt-6 mb-6 flex-wrap gap-x-4 gap-y-4">
                    {investorsStat.map((stat) => {
                        return (
                            <div
                                key={stat.id}
                                className="rounded-[8px] bg-[rgba(255,255,255,1)] border border-[rgba(225,231,236,1)] h-[144px] w-full sm:w-[230px] [@media(min-width:680px)]:w-[220px] shrink-0 gap-[10px] flex flex-col justify-center px-6"
                            >
                                <div className="text-[16px] font-semibold">{stat.title}</div>
                                <div className="text-[32px] font-bold">{stat.total}</div>
                            </div>
                        );
                    })}
                </div>
                <InvestorTable
                    className="mt-[40px]"
                    data={investors || []}
                    onAddInvestor={handleOnAddInvestor}
                    onViewInvestorDetails={handleOnViewInvestor}
                    isLoading={findAllInvestorsLoading}
                />
            </section>
        </div>
    );
};

export default Page;
