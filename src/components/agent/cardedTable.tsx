'use client';

import SearchInput from '@llh/components/search-input';
import { Card, CardContent, CardHeader } from '@packages/ui';
// import Pagination from '../general/_component/Pagination';
import CustomLoader from '../general/_component/Loader';
import Pagination2 from '../general/_component/pagination2';
import { CustomButton } from '../general/_component/CustomButton';
import { useFindAllAgentsQuery } from '@llh/services/agent';
import { DateRange } from 'react-day-picker';
import { useRouter } from 'next/navigation';
import AgentTable from './table';
import { useMemo, useState } from 'react';

export default function AgentCardedTable() {
    const router = useRouter();
    const [search, setSearch] = useState('');

    // Fetch ALL agents for client-side search and pagination
    const { data: agentsResponse, isLoading } = useFindAllAgentsQuery({ limit: 9999 });
    
    const allAgents = useMemo(() => agentsResponse?.data?.edges || [], [agentsResponse]);
    
    // Client-side filtered agents based on search
    const filteredAgents = useMemo(() => {
        if (!search.trim()) {
            return allAgents;
        }
        
        const searchLower = search.toLowerCase();
        return allAgents.filter((agent: any) => {
            const fullName = `${agent.firstName || ''} ${agent.lastName || ''}`.trim().toLowerCase();
            const email = (agent.email || '').toLowerCase();
            const agentCode = (agent.agentCode || '').toLowerCase();
            const phoneNumber = (agent.phoneNumber || '').toLowerCase();
            const companyName = (agent.companyName || '').toLowerCase();
            
            return (
                fullName.includes(searchLower) ||
                agent.firstName?.toLowerCase().includes(searchLower) ||
                agent.lastName?.toLowerCase().includes(searchLower) ||
                email.includes(searchLower) ||
                phoneNumber.includes(searchLower) ||
                agentCode.includes(searchLower) ||
                companyName.includes(searchLower) ||
                (agent.isActive ? 'active' : 'inactive').includes(searchLower) ||
                (agent.roleData?.name || '').toLowerCase().includes(searchLower)
            );
        });
    }, [allAgents, search]);
    
    // Client-side pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 10;
    
    // Calculate pagination for filtered results
    const totalPages = Math.ceil(filteredAgents.length / pageSize);
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedAgents = filteredAgents.slice(startIndex, endIndex);

    // Reset to page 1 when search changes
    const handleSearch = (value: string) => {
        setSearch(value);
        setCurrentPage(1);
    };

    const handlePageChange = ({ next, prev }: any) => {
        if (prev && currentPage > 1) {
            setCurrentPage(currentPage - 1);
        } else if (next && currentPage < totalPages) {
            setCurrentPage(currentPage + 1);
        }
    };

    const handleSetFrom_ToDatae = (from: Date, to: Date) => {
        // Not implemented yet
    };

    const handleDateChange = (e: DateRange) => {
        handleSetFrom_ToDatae(e.from as Date, e.to as Date);
    };

    const handleManageRoles = () => {
        router.push('/management/role');
    };

    const handleAddEmployee = () => {
        router.push('/management/add-employee');
    };

    const handleExport = () => {
        const rows = filteredAgents.map((agent: any) => ({
            'Agent Name': agent.firstName,
            'Agent Code': agent.agentCode || 'N/A',
            'No Of Investors': agent.noOfInvestors || '0',
            'Total Transaction': agent.totalTransactions || '0',
            'Total Commission': '0'
        }));

        const headers = ['Agent Name','Agent Code','No Of Investors','Total Transaction','Total Commission'];
        const csv = [headers.join(','), ...rows.map(r => headers.map(h => `"${String((r as any)[h] ?? '').replace(/"/g, '""')}"`).join(','))].join('\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', 'agents.csv');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    return (
        <div>
            <Card>
                <CardHeader className="grid gap-5">
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between flex-wrap-reverse gap-3 pt-4">
                        <div className="w-full sm:w-60">
                            <SearchInput
                                placeholder="Search by name, agent code, company, email..."
                                value={search}
                                onChange={(e) => handleSearch(e.target.value)}
                                type="text"
                            />
                        </div>
                        <div className="flex gap-4 items-center">
                            {/* <Filter selectedOption={''} handleSelectOptions={() => {}} /> */}
                            <CustomButton
                                disabled={false}
                                onClick={handleExport}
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
                    <div className="overflow-x-auto">
                        {isLoading ? <CustomLoader /> : <AgentTable data={paginatedAgents} />}
                    </div>
                    <Pagination2
                        currentPage={currentPage}
                        limit={pageSize}
                        totalItems={filteredAgents.length}
                        onPageChange={handlePageChange}
                        nextCursor={currentPage < totalPages ? 'next' : null}
                        prevCursor={currentPage > 1 ? 'prev' : null}
                        hasNextPage={currentPage < totalPages}
                        hasPrevPage={currentPage > 1}
                        isLoading={isLoading}
                    />
                </CardContent>
            </Card>
        </div>
    );
}
