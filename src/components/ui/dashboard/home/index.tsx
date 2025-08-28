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

const HomePage = () => {
    const { authData } = useAuth();

    const { data } = useQuery(['dashboard'], getDashboard);

    const dashboardStat = [
        { id: '1', title: 'Total Plots Sold', total: data?.totalPlot || 0 },
        { id: '2', title: 'Total Investors', total: data?.totalInvestor || 0 },
        { id: '3', title: 'Total Transactions', total: formatCurrency(data?.totalTransaction || 0) },
        { id: '4', title: 'Total Agent', total: data?.totalAgent || 0 }
    ];

    const setDate = () => {};

    return (
        <div className="w-full">
            <section className="flex justify-between">
                <div>
                    <h1 className="text-2xl font-semibold">Dashboard</h1>
                    <p>Hi {authData?.firstName} 👋, here&apos;s what&apos;s happening today.</p>
                </div>
            </section>

            <div className="flex mt-6 mb-6 flex-wrap gap-5 flex-row w-screen">
                {dashboardStat.map((stat) => {
                    return (
                        <div
                            key={stat.id}
                            className="rounded-[8px] bg-[rgba(255,255,255,1)] border border-[rgba(225,231,236,1)] p-6 gap-[10px] h-[140px] sm:w-[250px] w-full"
                        >
                            <div className="text-[16px] font-semibold">{stat.title}</div>
                            <div className="text-[20px] font-bold mt-5">{stat.total}</div>
                        </div>
                    );
                })}
            </div>

            <div className="p-5 bg-white sm:w-[1070px] mb-7 w-full border-[1px] border-[#E1E7EC] rounded-[8px]">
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

            <div className="mt-1 sm:w-[1070px] w-full">
                <Transactions data={[] as any} />
            </div>
        </div>
    );
};

export default HomePage;
