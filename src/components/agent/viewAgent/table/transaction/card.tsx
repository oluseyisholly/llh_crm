'use client';

import SearchInput from '@llh/components/search-input';
import { useDownloadCSVQuery } from '@llh/hooks/useDownloadCSV';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@packages/ui';
// import Pagination from '../../../../general/_component/Pagination';
import CustomLoader from '../../../../general/_component/Loader';
import Pagination2 from '../../../../general/_component/pagination2';
import { CustomButton } from '../../../../general/_component/CustomButton';
import { useFindAllTransactionsQuery } from '@llh/services/transaction';
import { useGetPaginationQuery } from '@llh/hooks/usePagination/pagination2';
import { DateRange } from 'react-day-picker';
import { useRouter } from 'next/navigation';
import Filter from '../../../../general/fliter';
import TransactionTable from './index';
import { AgentTypes } from '@llh/_shared/namespace/agents';
import { formartToNaira } from '@llh/utils';

interface TransactionCardedTableProps {
    agent?: AgentTypes;
    agentInvestorIds?: string[];
    displayTransactions?: any[];
}

export default function TransactionCardedTable({ agent, agentInvestorIds, displayTransactions }: TransactionCardedTableProps) {
    const router = useRouter();

    // Fetch all transactions from the endpoint
    const { data: transactionsData, isLoading: transactionsLoading } = useFindAllTransactionsQuery({
        limit: 1000 // Get all transactions to filter
    });

    // Filter transactions by investors that belong to the current agent
    const allTransactions = transactionsData?.data?.edges || [];
    const transactions = allTransactions.filter(transaction => 
        agentInvestorIds?.includes(transaction.investorId)
    );
    const totalCount = transactions.length;
    
    // Debug: Log what transactions we're actually using
    console.log('Transaction Card - Data Source:', {
        allTransactions: allTransactions.length,
        agentInvestorIds: agentInvestorIds?.length || 0,
        filteredTransactions: transactions.length,
        transactions: transactions
    });
    const pageInfo = transactionsData?.data?.pageInfo || {
        hasNextPage: false,
        hasPreviousPage: false,
        startCursor: null,
        endCursor: null
    };

    // For now, disable CSV export
    const isLoadingExport = false;
    const isLoading = transactionsLoading;

    const handleDateChange = (e: DateRange) => {
        // Date filtering can be implemented later if needed
    };

    // Calculate summary statistics from the transaction data
    const totalAmount = transactions.reduce((sum, transaction) => sum + (parseFloat(transaction.amount) || 0), 0);
    const fullyPaidCount = transactions.filter(t => t.paymentStatus === 'fully-paid').length;
    const partiallyPaidCount = transactions.filter(t => t.paymentStatus === 'partially-paid').length;
    const pendingCount = transactions.filter(t => t.paymentStatus === 'pending').length;

    // Debug logging
    console.log('Transaction Card Debug:', {
        agentId: agent?.id,
        agentInvestorIds,
        allTransactions: allTransactions.length,
        filteredTransactions: transactions.length,
        totalAmount,
        fullyPaidCount,
        partiallyPaidCount,
        pendingCount,
        sampleTransaction: transactions[0],
        sampleAllTransaction: allTransactions[0]
    });

    return (
        <div>
            <Card>
                <CardHeader className="grid gap-5">
                    <div className="flex items-center justify-between flex-wrap-reverse gap-3 pt-4">
                        <div className="w-60">
                            <SearchInput
                                placeholder="Search transactions"
                                value=""
                                onChange={() => {}}
                                type="text"
                            />
                        </div>
                        <div className="flex gap-4  items-center">
                            {/* <Filter selectedOption={''} handleSelectOptions={() => {}} /> */}
                            <CustomButton
                                disabled={isLoadingExport}
                                // onClick={() => handleManageRoles()}
                                variant="outline"
                            >
                                Export
                            </CustomButton>

                            {/* <Calendar22
                                showIcon={true}
                                className="flex justify-between w-32"
                                htmlFor=""
                                placeholder="Date"
                                onValueChange={(e) => handleDateChange(e as DateRange)}
                                variant={'range'}
                            /> */}
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    {isLoading ? <CustomLoader /> : <TransactionTable data={transactions} />}
                    <Pagination2
                        currentPage={1}
                        limit={20}
                        totalItems={totalCount}
                        onPageChange={() => {}}
                        nextCursor={pageInfo?.endCursor}
                        prevCursor={pageInfo?.startCursor}
                        hasNextPage={pageInfo?.hasNextPage}
                        hasPrevPage={pageInfo?.hasPreviousPage}
                        isLoading={isLoading}
                    />
                </CardContent>
            </Card>
        </div>
    );
}
