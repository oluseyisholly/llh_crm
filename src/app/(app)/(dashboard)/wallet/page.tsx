'use client';
import { Card, CardHeader, CardTitle } from '../../../../../packages';
import TransactionsCardedTable from '@llh/components/wallet/cardedWalletTable';
import BalanceContent from '@llh/components/wallet/balance';
import TabNavigation from '@llh/components/general/_component/TabNavigation';
import { useState } from 'react';
import PaymentSchedule from '@llh/components/wallet/paymentSchedule';

export default function Page() {
    const [activeTab, setActiveTab] = useState('transactions');

    const renderActiveView = () => {
        switch (activeTab) {
            case 'transactions':
                return <TransactionsCardedTable />;
            case 'payment schedule':
                return <PaymentSchedule />;
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen px-[5px]  lg:px-[70px] ">
            <section className="flex items-center justify-between py-5">
                <h1 className="text-2xl font-black">Wallet</h1>
            </section>

            <section className=" my-7">
                <div className="border border-gray-100 rounded-xl">
                    <Card className="w-full flex justify-between">
                        <div className='w-[300px]'>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-[16px]">Total Wallet Balance</CardTitle>
                            </CardHeader>
                            <BalanceContent />
                        </div>

                        <div className='w-[300px]'>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-[16px]">Wema Bank Balance</CardTitle>
                            </CardHeader>
                            <BalanceContent />
                        </div>
                    </Card>
                </div>
            </section>
            <section>
                <TabNavigation
                    activeTab={activeTab}
                    onTabChange={setActiveTab}
                    tabs={['transactions', 'payment schedule']}
                />
                {renderActiveView()}
            </section>
        </div>
    );
}
