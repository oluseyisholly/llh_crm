'use client';

import { useCallback, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery } from 'react-query';
import { IconLoader2 } from '@tabler/icons-react';

import InvestorTable from '@llh/components/investor/table/investor-table';
import { useInvestor } from '@llh/hooks';
import { fetchInvestor } from '@llh/queries/investor';
import { InvestorNameSpace } from '@llh/_shared/namespace/investor';
import { debounce } from '@llh/hooks/debounce';
import { useAppSelector } from '@llh/redux/store';
import { actionKeys, findAction, ModuleKeys } from '@llh/utils/permissions';
import { Card, CardContent, CardHeader, CardTitle } from '@packages/ui';

type StatProp = {
    id: string;
    title: string;
    total: number;
};

const Page = () => {
    const router = useRouter();

    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState<Record<string, any>>({});
    const [filterValues, setFilterValues] = useState<Record<string, any>>({});
    const [prev, setPrev] = useState('');
    const [nextPage, setNextPage] = useState('');

    const permissionData = useAppSelector((state) => state.permission);
    const canViewInvestor = findAction(ModuleKeys.investor, actionKeys.canView, permissionData);

    const { getInvestorCount, getInvestorCountLoading } = useInvestor({
        callInvestorCount: true
    });

    /** ✅ Stable query key */
    const queryKey = useMemo(
        () => ['investors', search, JSON.stringify(filterValues), prev, nextPage],
        [search, filterValues, prev, nextPage]
    );

    const { data, isLoading } = useQuery({
        queryKey,
        queryFn: () => fetchInvestor(search, filterValues, prev, nextPage),
        keepPreviousData: true
    });

    const onPaginate = (section: 'prev' | 'next', value: string) => {
        if (section === 'prev') setPrev(value);
        if (section === 'next') setNextPage(value);
    };

    /** ✅ Debounced input handler (CORRECT usage) */
    const debouncedSearch = useCallback(
        debounce((value: string) => {
            setPrev('');
            setNextPage('');
            setSearch(value);
        }, 500),
        []
    );

    const onFilter = () => {
        setPrev('');
        setNextPage('');
        setFilterValues(filter);
    };

    const handleAddInvestor = () => {
        router.push('/investor/add');
    };

    const handleViewInvestor = (investor: InvestorNameSpace.Investor) => {
        router.push(`/investor/${investor.id}/profile`);
    };

    const investorsStat: StatProp[] = [
        { id: '1', title: 'Total Investors', total: Number(getInvestorCount?.data?.total ?? 0) },
        { id: '2', title: 'Default Investors', total: Number(getInvestorCount?.data?.default ?? 0) },
        { id: '3', title: 'Active Investors', total: Number(getInvestorCount?.data?.active ?? 0) },
        { id: '4', title: 'Inactive Investors', total: Number(getInvestorCount?.data?.inactive ?? 0) }
    ];

    return (
        <div className="min-h-screen px-[5px] lg:px-[70px]">
            {/* Header */}
            <div className="py-5">
                <p className="text-3xl font-black">Investors</p>
            </div>

            {/* Stats */}
            <section className="grid mt-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {investorsStat.map((stat) => (
                    <Card
                        key={stat.id}
                        className="rounded-xl h-[144px] border border-[#EDEFF3] transition-all hover:scale-95"
                    >
                        <CardHeader className="pb-2">
                            <CardTitle className="text-base">{stat.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-[32px] font-semibold">
                                {getInvestorCountLoading ? (
                                    <IconLoader2 className="h-10 w-10 animate-spin" />
                                ) : (
                                    stat.total.toLocaleString()
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </section>

            {/* Table */}
            <InvestorTable
                className="mt-[40px]"
                setSearch={debouncedSearch}
                setFilter={setFilter}
                filter={filter}
                data={
                    canViewInvestor
                        ? data ?? { edges: [], pageInfo: undefined, totalCount: 0 }
                        : { edges: [], pageInfo: undefined, totalCount: 0 }
                }
                onAddInvestor={handleAddInvestor}
                onViewInvestorDetails={handleViewInvestor}
                isLoading={isLoading}
                onFilter={onFilter}
                onPaginate={onPaginate}
            />
        </div>
    );
};

export default Page;
