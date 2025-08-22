'use client';

import Offers from '@llh/components/general/offers';
import Payment from '@llh/components/general/payment';
import PropertyDetails from '@llh/components/general/property-details';
import InvestorTable from '@llh/components/investor/table/investor-table';
import { useAppSelector } from '@llh/redux/store';
import {
    useFindAllInvestorsByPlotIdQuery,
    useFindAllTransactionsQuery,
    useLazyFindAllInvestorsByPlotIdQuery,
    useLazyFindAllTransactionsQuery
} from '@llh/services';
import { formatTransactions, TransactionRow } from '@packages/utils/tableDataTransformer';
import Image from 'next/image';
import { useMemo, useState } from 'react';
import TransactionTable from '../investor/table/transaction-table';
import { useRouter } from 'next/navigation';
import { Plots, properties } from '@llh/_shared/_utils/data';
import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import BackButton from '../general/backbutton';

type View = 'Property Details' | 'Transactions' | 'Payment' | 'Investors';

export default function DisplayPlot({ id }: { id: string }) {
    // const data = useAppSelector((state) => state.plot.lastResponse);
    const subDistrictProps = Plots.find((property) => property.id === id) as PlotNameSpace.Plot;
    const data = { data: { ...subDistrictProps } };

    // const {
    //     data: investorsData,
    //     isLoading,
    //     isError
    // } = useFindAllInvestorsByPlotIdQuery({
    //     plotId: data?.data?.id as string
    // });
    const [push, { data: investorsData, isLoading, isError }] = useLazyFindAllInvestorsByPlotIdQuery();

    const [trigger, { data: transactionsData, isLoading: isLoadingTransactions, isError: isErrorTransactions }] =
        useLazyFindAllTransactionsQuery();

    const transactions = useMemo<TransactionRow[]>(() => {
        return transactionsData ? formatTransactions(transactionsData) : [];
    }, [transactionsData]);
    const router = useRouter();

    // const { data, isLoading, isError } = useGetPlotByQueryQuery(lastResponse ? lastResponse : skipToken);
    const [isViewing, setViewing] = useState<View>('Property Details');
    const handleViewChange = (view: View) => {
        console.log('view');
        setViewing(view);
        if (view === 'Investors') {
            push({ plotId: data?.data?.id as string });
        }
        if (view === 'Transactions') {
            trigger({ plotId: data?.data?.id as string });
        }
    };
    const handleEditPlot = () => {
        router.push(`/plots/update/step-1?pid=${data?.data?.id}`);
    };

    return (
        <div>
            <div className="flex items-center space-x-4">
                <BackButton
                    isArrow={true}
                    title={data?.data?.district}
                    subTitle={`${data?.data?.landUse}, ${data?.data?.density}, ${data?.data?.landPreference}`}
                    isBadge={false}
                />
            </div>
            <div className="mt-9 relative">
                {/* edit plot button */}
                {/* <button
                    className=" bg-white h-[40px] px-5 text-[rgba(0,128,128,1)] text-[16px] rounded-[8px] hover:opacity-80 cursor-pointer absolute top-5 right-10"
                    type="submit"
                    onClick={handleEditPlot}
                >
                    Edit Plots
                </button> */}
                <Image
                    src={data?.data?.images[0] as string}
                    alt=""
                    width={1000}
                    height={360}
                    className="w-full h-[360px] rounded-lg"
                />
            </div>

            <section className="grid text-center sm:grid-cols-[repeat(4,1fr)] mt-10">
                {/* PROPERTY DETAILS */}
                <div
                    onClick={() => handleViewChange('Property Details')}
                    className={`${
                        isViewing === 'Property Details'
                            ? 'text-[rgba(0,128,128,1)] border-b-2 border-[rgba(0,128,128,1)]'
                            : 'text-black border-none'
                    } pb-2 font-semibold cursor-pointer hover:opacity-70`}
                >
                    Property Details
                </div>

                {/* TRANSACTIOSN */}
                <div
                    onClick={() => handleViewChange('Transactions')}
                    className={`${
                        isViewing === 'Transactions'
                            ? 'text-[rgba(0,128,128,1)] border-b-2 border-[rgba(0,128,128,1)]'
                            : 'text-black border-none'
                    } pb-2 font-semibold cursor-pointer hover:opacity-70`}
                >
                    Transactions
                </div>

                {/* PAYMENTS */}
                <div
                    onClick={() => handleViewChange('Payment')}
                    className={`${
                        isViewing === 'Payment'
                            ? 'text-[rgba(0,128,128,1)] border-b-2 border-[rgba(0,128,128,1)]'
                            : 'text-black border-none'
                    } pb-2 font-semibold cursor-pointer hover:opacity-70`}
                >
                    Payment
                </div>

                {/* INVESTORS */}
                <div
                    onClick={() => handleViewChange('Investors')}
                    className={`${
                        isViewing === 'Investors'
                            ? 'text-[rgba(0,128,128,1)] border-b-2 border-[rgba(0,128,128,1)]'
                            : 'text-black border-none'
                    } pb-2 font-semibold cursor-pointer hover:opacity-70`}
                >
                    Investors
                </div>

                {/* OFFERS */}
                {/* <div
                    onClick={() => handleViewChange('Offers')}
                    className={`${
                        isViewing === 'Offers'
                            ? 'text-[rgba(0,128,128,1)] border-b-2 border-[rgba(0,128,128,1)]'
                            : 'text-black border-none'
                    } pb-2 font-semibold cursor-pointer hover:opacity-70`}
                >
                    Offers
                </div> */}
            </section>

            {isViewing === 'Property Details' && <PropertyDetails data={data} />}
            {isViewing === 'Payment' && <Payment />}
            {isViewing === 'Transactions' && <TransactionTable data={transactions} isLoading={isLoadingTransactions} />}
            {/* {isViewing === 'Transactions' && <Transactions data={data} />} */}
            {isViewing === 'Investors' && (
                <InvestorTable
                    data={investorsData && investorsData !== undefined ? investorsData.data.edges : []}
                    isLoading={isLoading}
                />
            )}
            {/* {isViewing === 'Offers' && <Offers />} */}
        </div>
    );
}

const tabs: View[] = ['Property Details', 'Transactions', 'Payment', 'Investors'];
