'use client';

import InvestorTable from '@llh/components/investor/table/investor-table';
import { useRouter } from 'next/navigation';
import { useInvestor } from '@llh/hooks';
import { InvestorNameSpace } from '@llh/_shared/namespace/investor';
import { Card, CardContent, CardHeader, CardTitle } from '@packages/ui';
import { IconLoader2 } from '@tabler/icons-react';

type statProp = {
    id: string;
    title: string;
    total: number;
};

const Page = () => {
    const router = useRouter();

    const { findAllInvestorsLoading, findAllInvestorsResponse } = useInvestor({ callInvestors: true });
    const { getInvestorCount, getInvestorCountLoading } = useInvestor({ callInvestorCount: true });

    const investors = findAllInvestorsResponse?.data.edges?.map((investor: InvestorNameSpace.Investor) => ({
        investorName: `${investor.firstName} ${investor.lastName}`,
        date: investor.createdAt,
        accountNumber: investor?.meta?.accountNumber,
        agentName: investor?.meta?.agentName,
        accountType: investor?.meta?.name ? 'CP' : 'I',
        ...investor,
        phoneNumber: `${investor.meta?.countryCode || ''}${investor.phoneNumber}`,
        status: investor.status || 'NA'
    }));
    const handleOnAddInvestor = () => {
        router.push('/investor/add');
    };

    const handleOnViewInvestor = (investor: InvestorNameSpace.Investor) => {
        router.push(`/investor/${investor.id}/profile`);
    };

    const investorsStat: statProp[] = [
        { id: '1', title: 'Total Investors', total: getInvestorCount?.data?.total || 0 },
        { id: '2', title: 'Default Investors', total: getInvestorCount?.data?.default || 0 },
        { id: '3', title: 'Active Investors', total: getInvestorCount?.data?.active || 0 },
        { id: '4', title: 'Inactive Investors', total: getInvestorCount?.data?.inactive || 0 }
    ];

    return (
        <div className="min-h-screen bg-[#FAFFFF]">
            <div className="py-5">
                <p className="text-3xl font-semibold">Investor</p>
            </div>
            <section className="grid mt-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 h-[144px]">
                {investorsStat.map((stat) => {
                    return (
                        <div key={stat.id} className="rounded-xl border-gray-100 ">
                            <Card className="rounded-xl h-[144px]  dark:border-white/5 bg-card text-card-foreground border-1 border-[#EDEFF3] transition-all duration-300 ease-in-out transform-gpu hover:scale-95">
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-base">{stat.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-[32px] font-semibold">
                                        {getInvestorCountLoading ? (
                                            <IconLoader2 className="mr-2 h-10 w-10 animate-spin" />
                                        ) : (
                                            stat.total?.toLocaleString()
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    );
                })}
            </section>

            <div className="w-full mx-auto py-8">
                <InvestorTable
                    className="mt-[40px]"
                    data={investors || []}
                    onAddInvestor={handleOnAddInvestor}
                    onViewInvestorDetails={handleOnViewInvestor}
                    isLoading={findAllInvestorsLoading}
                />
            </div>
        </div>
    );
};

export default Page;
