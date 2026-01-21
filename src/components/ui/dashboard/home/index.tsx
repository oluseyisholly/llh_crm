/* eslint-disable @next/next/no-img-element */
/** @format */
'use client';

import React, { useState } from 'react';
import { useAuth } from '@llh/hooks';
import { useQuery } from 'react-query';
import { IconLoader2 } from '@tabler/icons-react';
import { getDashboard } from '@llh/queries/transaction';
import { AggregatrAmount, formatCurrency } from '@llh/_shared/_utils/currency';
import Transactions from '@llh/components/general/transactions';
import LineGraph from '@llh/components/_shared/Graphs/LineGraph';
import { Card, CardContent, CardHeader, CardTitle } from '@packages/ui';
import CustomDateRangePicker from '@llh/components/general/dateRangePicker';
import { startOfYear } from 'date-fns';

const HomePage = () => {
    const { authData } = useAuth();
    const [fromDate, setFromDate] = useState(startOfYear(new Date()).toLocaleDateString());
    const [toDate, setToDate] = useState(new Date().toLocaleDateString());

    const { data, isLoading } = useQuery(['dashboard', fromDate, toDate], () => getDashboard(fromDate, toDate));

    const dashboardStat = [
        {
            id: '1',
            icon: '/images/dashboard-icon-1.svg',
            link: '/plots',
            title: 'Total Plots Sold',
            total: data?.totalPlot || 0
        },
        {
            id: '2',
            icon: '/images/dashboard-icon-2.svg',
            link: '/investor',
            title: 'Total Investors',
            total: data?.totalInvestor || 0
        },
        {
            id: '3',
            icon: '/images/dashboard-icon-3.svg',
            title: 'Total Transactions',
            link: '/wallet',
            total: AggregatrAmount(data?.totalTransaction || 0)
        },
        {
            id: '4',
            icon: '/images/dashboard-icon-4.svg',
            // link: '/agent',
            title: 'Total Agents',
            total: data?.totalAgent || 0
        }
    ];

    return (
        <div className="min-h-screen overflow-hidden  px-[5px]  lg:px-[70px] ">
            <div className="py-5">
                <p className="text-3xl font-black">Dashboard</p>
                <p>Hi {authData?.firstName} 👋, here&apos;s what&apos;s happening today.</p>
            </div>
            <section className="grid mt-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {dashboardStat.map((stat) => {
                    return (
                        <div
                            key={stat.id}
                            className="rounded-xl border-gray-100 cursor-pointer"
                            onClick={() => {
                                if (stat.link) {
                                    return (window.location.href = stat.link || '');
                                }
                            }}
                        >
                            <Card className="rounded-[8px] h-[144px]  dark:border-white/5 bg-card text-card-foreground border-1 border-[#EDEFF3] transition-all duration-300 ease-in-out transform-gpu hover:scale-95">
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-[16px]">{stat.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-[20px] font-semibold">
                                        {isLoading ? (
                                            <IconLoader2 className="mr-2 h-10 w-10 animate-spin" />
                                        ) : (
                                            <div className="flex gap-3">
                                                <img
                                                    src={stat.icon}
                                                    width={40}
                                                    height={40}
                                                    alt=" Logo"
                                                    className="object-contain"
                                                />
                                                {stat.total?.toLocaleString()}
                                            </div>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    );
                })}
            </section>

            <div className="w-full mx-auto mt-8">
                <div className="p-5 bg-white mb-7 w-full border-[1px] border-[#E1E7EC] rounded-[8px]">
                    <div className="flex justify-between">
                        <div>
                        <h3 className="text-[24px] font-semibold">Analytics</h3>
                        <p className='text-sm'>Dispaying record from {fromDate} to {toDate}</p>
                        </div>
                        <div className="w-[200px]">
                            <CustomDateRangePicker
                                onChange={(e) => {
                                    setFromDate(e.startDate?.toLocaleDateString() || '');
                                    setToDate(e.endDate?.toLocaleDateString() || '');
                                }}
                                showLabel={false}
                            />
                        </div>
                    </div>

                    <div className="flex gap-10 my-7">
                        <div>
                            <h3 className="text-[24px] font-semibold">{data?.totalPlot || 0}</h3>
                            <div className="flex rounded-[50px] gap-2 px-2  py-[2px] items-center">
                                <div className={`w-[5px] h-[5px] rounded-full bg-[#008080]`}></div>
                                <p className="text-[16px]">Total Plots</p>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-[24px] font-semibold break-words whitespace-normal">
                                {formatCurrency(data?.totalTransaction || 0)}
                            </h3>
                            <div className="flex rounded-[50px] gap-2 px-2  py-[2px] items-center">
                                <div className={`w-[5px] h-[5px] rounded-full bg-[#799EFF]`}></div>
                                <p className="text-[16px]">Total Transactions</p>
                            </div>
                        </div>
                    </div>

                    <LineGraph data={data?.analytics?.transactions || []} />
                </div>
            </div>

            <div className="w-full mx-auto pb-8">
                <Transactions data={[] as any} />
            </div>
        </div>
    );
};

export default HomePage;
