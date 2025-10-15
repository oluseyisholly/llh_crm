/* eslint-disable @typescript-eslint/ban-ts-comment */
'use client';

import Payment from '@llh/components/general/payment';
import PropertyDetails from '@llh/components/general/property-details';
import InvestorTable from '@llh/components/investor/table/investor-table';
import { useAppSelector } from '@llh/redux/store';
import { useLazyFindAllInvestorsByPlotIdQuery, useLazyGetSingleSubDistrictTransactionsQuery } from '@llh/services';
import { formatTransactions, TransactionRow } from '@packages/utils/tableDataTransformer';
import Image from 'next/image';
import { useMemo, useState } from 'react';
import BackButton from '../general/backbutton';
import TransactionTable from '../investor/table/transaction-table';
import { useRouter } from 'next/navigation';
import { actionKeys, findAction, ModuleKeys } from '@llh/utils/permissions';
import { IPaymentTerms } from '@llh/_shared/namespace';

type View = 'Property Details' | 'Transactions' | 'Payment' | 'Investors';

export default function DisplayPlot({ id }: { id: string }) {
    console.log({ id });
    const data = useAppSelector((state) => state.plot.lastResponse);
    const permissionData = useAppSelector((state) => state.permission);
    const canUpdateAdmin = findAction(ModuleKeys.admin, actionKeys.canUpdate, permissionData);
    const [, setSearch] = useState('');

    const [push, { data: investorsData, isLoading }] = useLazyFindAllInvestorsByPlotIdQuery();

    const [trigger, { data: transactionsData, isLoading: isLoadingTransactions }] =
        useLazyGetSingleSubDistrictTransactionsQuery();

    const transactions = useMemo<TransactionRow[]>(() => {
        return transactionsData ? formatTransactions(transactionsData) : [];
    }, [transactionsData]);

    // const { data, isLoading, isError } = useGetPlotByQueryQuery(lastResponse ? lastResponse : skipToken);
    const [isViewing, setViewing] = useState<View>('Property Details');
    const handleViewChange = (view: View) => {
        // console.log('view');
        setViewing(view);
        if (view === 'Investors') {
            push({ plotId: data?.id as string });
        }
        if (view === 'Transactions') {
            trigger({ subDistrictId: data?.id as string });
        }
    };

    const router = useRouter();

    const toForm = () => {
        router.push(`/plots/edit-plot/step-1?id=${id}`);
    };

    return (
        <div className="px-[5px]  lg:px-[50px]">
            <div className="flex items-center justify-between space-x-4">
                <BackButton
                    isArrow={true}
                    title={data?.district as string}
                    subTitle={`${data?.landUse}, ${data?.density}, ${data?.landPreference}`}
                    isBadge={false}
                />
                {canUpdateAdmin && (
                    <div className="flex justify-end gap-x-3 w-[50%]">
                        <button
                            onClick={toForm}
                            className="bg-[#008080] cursor-pointer w-full rounded max-w-[170px] text-white px-10 py-3 text-xl hover:bg-[#006666]"
                        >
                            Edit Plot
                        </button>
                    </div>
                )}
            </div>
            <div className="mt-9 relative">
                <Image
                    src={data?.images[0] || '/images/property-big.png'}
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
            </section>

            {isViewing === 'Property Details' && (
                <PropertyDetails data={data} propertyType={data?.districtId ? 'SubDistrict' : 'PurchasedPlot'} />
            )}
            {isViewing === 'Payment' && (
                <Payment
                    propertyType={data?.districtId ? 'SubDistrict' : 'PurchasedPlot'}
                    paymentTerms={data?.paymentTerms as IPaymentTerms[]}
                />
            )}
            {isViewing === 'Transactions' && <TransactionTable data={transactions} isLoading={isLoadingTransactions} />}
            {isViewing === 'Investors' && (
                <InvestorTable
                    setSearch={setSearch}
                    // data={investorsData && investorsData !== undefined ? investorsData.data.edges : []}
                    // @ts-ignore
                    data={investorsData || { data: {} }}
                    isLoading={isLoading}
                />
            )}
        </div>
    );
}

export const tabs: View[] = ['Property Details', 'Transactions', 'Payment', 'Investors'];
