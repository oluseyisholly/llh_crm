import { Calendar22 } from '../../../../../packages/date-picker2';
import { statProp } from '@llh/components/general/statCard';
import Transactions from '@llh/components/general/transactions';
import SearchInput from '@llh/components/search-input';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../../packages';
import TransactionsCardedTable from '@llh/components/wallet/cardedWalletTable';
import { formartToNaira } from '@llh/utils';
import BalanceContent from '@llh/components/wallet/balance';

const walletStat: statProp[] = [{ id: '1', title: 'Total Wallet Balance', total: '₦200,000,000' }];

export default function Page() {
    return (
        <div className="w-full px-[5px] lg:px-[70px]">
            <section className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold">Wallet</h1>
                {/* <div className="flex items-center gap-x-[64px]">
          <SearchInput
            className="w-60"
            placeholder=""
            onChange={() => {}}
            value=""
          />
          <Calendar22 showIcon={true} className="flex justify-between w-32" htmlFor="" placeholder="Date"/>
        </div> */}
            </section>

            <section className=" my-7">
                <div className="border border-gray-100 rounded-xl">
                    <Card className="w-full">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-[16px]">Total Wallet Balance</CardTitle>
                        </CardHeader>
                       <BalanceContent/>
                    </Card>
                </div>
            </section>
            <section>
                <TransactionsCardedTable />
            </section>
        </div>
    );
}
