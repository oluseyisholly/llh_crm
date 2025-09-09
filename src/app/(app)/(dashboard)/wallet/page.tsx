import { Card, CardHeader, CardTitle } from '../../../../../packages';
import TransactionsCardedTable from '@llh/components/wallet/cardedWalletTable';
import BalanceContent from '@llh/components/wallet/balance';

export default function Page() {
    return (
        <div className="min-h-screen px-[5px]  lg:px-[70px] ">
            <section className="flex items-center justify-between py-5">
                <h1 className="text-2xl font-semibold">Wallet</h1>
            </section>

            <section className=" my-7">
                <div className="border border-gray-100 rounded-xl">
                    <Card className="w-full">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-[16px]">Total Wallet Balance</CardTitle>
                        </CardHeader>
                        <BalanceContent />
                    </Card>
                </div>
            </section>
            <section>
                <TransactionsCardedTable />
            </section>
        </div>
    );
}
