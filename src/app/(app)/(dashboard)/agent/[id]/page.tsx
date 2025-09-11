import Header from '@llh/components/general/_component/header';
import React from 'react';
import ContentBody from '../../body';
import { Card, CardHeader, CardTitle } from '@packages/ui';
import ViewAgent from '@llh/components/agent/viewAgent';
import NoOfInvestors from '@llh/components/agent/viewAgent/noOfInvestors';
import TotalTransactionValue from '@llh/components/agent/viewAgent/totalTransactionValue';
import TotalCommission from '@llh/components/agent/viewAgent/totalCommissionValue';

const Admin = (): React.JSX.Element => {
    return (
        <div className="w-full ">
            <Header hasBack={true} title={'Joseph Ajayi JA975348567'} />
            <ContentBody>
                <section className=" my-7">
                    <div className="flex border gap-[16px] border-gray-100 rounded-xl">
                        <Card className="w-full">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-[16px] font-black">Investors</CardTitle>
                            </CardHeader>
                            <NoOfInvestors />
                        </Card>
                        <Card className="w-full">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-[16px]  font-black">Total Transaction Value </CardTitle>
                            </CardHeader>
                            <TotalTransactionValue />
                        </Card>
                        <Card className="w-full">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-[16px]  font-black">Total Commission Value</CardTitle>
                            </CardHeader>
                            <TotalCommission />
                        </Card>
                    </div>
                </section>
                <ViewAgent />
            </ContentBody>
        </div>
    );
};

export default Admin;
