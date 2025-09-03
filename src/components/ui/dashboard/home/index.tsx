/** @format */
'use client';
import React from 'react';
import { DatePicker } from '../../../../../packages/date-picker';
import { useQuery } from 'react-query';
import { useAuth } from '@llh/hooks';
import { getDashboard } from '@llh/queries/transaction';
import { formatCurrency } from '@llh/_shared/_utils/currency';
import Transactions from '@llh/components/general/transactions';
import LineGraph from '@llh/components/_shared/Graphs/LineGraph';
import { Card, CardContent, CardHeader, CardTitle } from '@packages/ui';
import { IconLoader2 } from '@tabler/icons-react';

const HomePage = () => {
    const { authData } = useAuth();

    const { data, isLoading } = useQuery(['dashboard'], getDashboard);

    const dashboardStat = [
        { id: '1', title: 'Total Plots Sold', total: data?.totalPlot || 0 },
        { id: '2', title: 'Total Investors', total: data?.totalInvestor || 0 },
        { id: '3', title: 'Total Transactions', total: formatCurrency(data?.totalTransaction || 0) },
        { id: '4', title: 'Total Agent', total: data?.totalAgent || 0 }
    ];

    const setDate = () => {};

    return (
        <div className="min-h-screen overflow-hidden">
            <div className="py-5">
                <p className="text-3xl font-semibold">Dashboard</p>
                <p>Hi {authData?.firstName} 👋, here&apos;s what&apos;s happening today.</p>
            </div>
            <section className="grid mt-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {dashboardStat.map((stat) => {
                    return (
                        <div key={stat.id} className="rounded-xl border-gray-100 ">
                            <Card className="rounded-xl h-[144px]  dark:border-white/5 bg-card text-card-foreground border-1 border-[#EDEFF3] transition-all duration-300 ease-in-out transform-gpu hover:scale-95">
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-base">{stat.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-[32px] font-semibold">
                                        {isLoading ? (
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
                <div className="p-5 bg-white mb-7 w-full border-[1px] border-[#E1E7EC] rounded-[8px]">
                    <div className="flex justify-between">
                        <h3 className="text-[24px] font-semibold">Analytics</h3>
                        <div>
                            <DatePicker setDate={setDate} />
                        </div>
                    </div>

                    <div className="flex gap-10">
                        <div>
                            <h3 className="text-[24px] font-semibold">{data?.totalPlot || 0}</h3>
                            <p className="text-[16px]">Total Plots</p>
                        </div>

                        <div>
                            <h3 className="text-[24px] font-semibold">{formatCurrency(data?.totalTransaction || 0)}</h3>
                            <p className="text-[16px]">Total Transactions</p>
                        </div>
                    </div>

                    <LineGraph data={(data?.analytics?.transactions || []).concat(data?.analytics?.plots || [])} />
                </div>
            </div>

            <div className="w-full mx-auto py-8">
                <Transactions data={[] as any} />
            </div>
        </div>
    );
};

export default HomePage;
