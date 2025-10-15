'use client';

import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import Payment from '@llh/components/general/payment';
import PropertyDetails from '@llh/components/general/property-details';
import {
    useGetSinglePlotQuery,
    useLazyFindAllInvestorsByPlotIdQuery,
    useLazyGetSingleSubDistrictTransactionsQuery
} from '@llh/services';
import { formatTransactions, TransactionRow } from '@packages/utils/tableDataTransformer';
import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import BackButton from '../general/backbutton';
import TransactionTable from '../investor/table/transaction-table';
import { IconLoader2 } from '@tabler/icons-react';
import { District } from '../general/_component/types/property';
import { Offer } from '../general/_component/types/offers';
import { IPaymentTerms, PaymentTermType } from '@llh/_shared/namespace';

type View = 'Property Details' | 'Transactions' | 'Payment' | 'Investors';

export default function PlotProperty({ id }: { id: string }) {
    const {
        data,
        isLoading: isLoadingPlot,
        isError: isErrorPlot,
        isFetching: isFetchPlot
    } = useGetSinglePlotQuery({ id });
    const [plot, setPlot] = useState<PlotNameSpace.IPurchasedPlot | null>(null);
    console.log(plot);
    useEffect(() => {
        if (isLoadingPlot) {
            setPlot(null);
        } else if (data?.data) {
            setPlot(data?.data as PlotNameSpace.IPurchasedPlot);
        }
    }, [isLoadingPlot, data]); // Added data to dependencies

    const [push, { data: investorsData, isLoading }] = useLazyFindAllInvestorsByPlotIdQuery();

    const [trigger, { data: transactionsData, isLoading: isLoadingTransactions }] =
        useLazyGetSingleSubDistrictTransactionsQuery();

    const transactions = useMemo<TransactionRow[]>(() => {
        return transactionsData ? formatTransactions(transactionsData) : [];
    }, [transactionsData]);

    // const { data, isLoading, isError } = useGetPlotByQueryQuery(lastResponse ? lastResponse : skipToken);
    const [isViewing, setViewing] = useState<View>('Property Details');
    const handleViewChange = (view: View) => {
        console.log('view');
        setViewing(view);
        if (view === 'Investors') {
            push({ plotId: plot?.id as string });
        }
        if (view === 'Transactions') {
            trigger({ subDistrictId: plot?.offer?.subDistrictId as string });
        }
    };

    return (
        <div className='px-[30px]'>
            <div className="flex items-center space-x-4 px-[10px]">
                <BackButton
                    isArrow={true}
                    title={isLoadingPlot ? '' : (plot?.offer?.district as string)}
                    subTitle={
                        isLoadingPlot
                            ? ''
                            : `${plot?.offer?.landUse}, ${plot?.offer?.density}, ${plot?.offer?.landPreference}`
                    }
                    isBadge={false}
                />
            </div>

            {isLoadingPlot ? (
                // Show multiple loading skeletons instead of just one spinner
                Array.from({ length: 1 }).map((_, index) => (
                    <div key={index} className="animate-pulse bg-gray-200 h-[340px] rounded-lg"></div>
                ))
            ) : (
                <>
                    <div className="mt-9 relative">
                        <Image
                            src={plot?.offer?.images?.[0] ?? '/images/property-big.png'}
                            alt=""
                            width={1000}
                            height={360}
                            className="w-full h-[360px] rounded-lg"
                        />
                    </div>

                    <section className="grid text-center sm:grid-cols-[repeat(3,1fr)] mt-10">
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

                        {/* TRANSACTION */}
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
                    </section>
                </>
            )}

            {isLoadingPlot ? (
                // Show multiple loading skeletons instead of just one spinner
                <div className="w-full py-10 flex justify-center">
                    <IconLoader2 className="mr-2 h-10 w-10 animate-spin" />
                </div>
            ) : isViewing === 'Property Details' ? (
                <PropertyDetails data={plot} propertyType={!plot?.id ? 'SubDistrict' : 'PurchasedPlot'} />
            ) : isViewing === 'Payment' ? (
                <Payment
                    paymentTerms={plot?.offer?.paymentTerms as IPaymentTerms[]}
                    propertyType={!plot?.id ? 'SubDistrict' : 'PurchasedPlot'}
                />
            ) : (
                isViewing === 'Transactions' && (
                    <TransactionTable data={transactions} isLoading={isLoadingTransactions} />
                )
            )}
        </div>
    );
}

export const tabs: View[] = ['Property Details', 'Transactions', 'Payment', 'Investors'];
