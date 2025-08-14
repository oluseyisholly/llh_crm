'use client';
import SearchInput from '@llh/components/search-input';
import InvestorTable from '@llh/components/investor/investor-table';
import { Card, CardContent, CardHeader, CardTitle } from '@packages/card';
import { Calendar22 } from '@packages/date-picker2';
import { ChangeEvent, useState } from 'react';

type statProp = {
    id: string;
    title: string;
    total: string;
};

const investorsStat: statProp[] = [
    { id: '1', title: 'Total Investors', total: '1,200' },
    { id: '2', title: 'Total Investors', total: '1,200' },
    { id: '3', title: 'Total Investors', total: '1,050' },
    { id: '4', title: 'Total Investors', total: '500' }
];

const Page = () => {
    const [value, setValue] = useState('');

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setValue(e.target.value); // Updates state with new input value
    };

    return (
        <div className="w-full">
            <section className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold">Investors</h1>
                <div className="flex items-center gap-x-3">
                    <SearchInput className="" placeholder="" onChange={handleChange} value={value} />
                    <Calendar22 showIcon={true} className="" htmlFor="" placeholder="Date" />
                </div>
            </section>

            <div className="w-full my-10">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {investorsStat.map((stat) => {
                        return (
                            <div key={stat.id} className="">
                                <Card className="rounded-xl  dark:border-white/5 bg-card text-card-foreground border-1 border-[#EDEFF3] transition-all duration-300 ease-in-out transform-gpu hover:scale-95">
                                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                                        <CardTitle className="text-sm">{stat.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">{stat.total}</div>
                                    </CardContent>
                                </Card>
                            </div>
                        );
                    })}
                </div>
            </div>
            <InvestorTable />
            {/* <InvestorsDashboard /> */}
        </div>
    );
};

export default Page;
