'use client';

import { Card, CardContent, CardHeader } from '@packages/ui';
import CommissionTable from './index';
import { TransactionNameSpace } from '@llh/_shared/namespace/transaction';
import { useMemo, useState } from 'react';
import SearchInput from '@llh/components/search-input';
import { CustomButton } from '../../../../general/_component/CustomButton';

export default function CommissionCardedTable({ data }: { data?: TransactionNameSpace.TransactionResponse[] }) {
    const [query, setQuery] = useState('');

    const filtered = useMemo(() => {
        if (!data || !query.trim()) return data || [];
        const q = query.trim().toLowerCase();
        return (data || []).filter((t) => {
            const name = `${t?.investor?.firstName || ''} ${t?.investor?.lastName || ''}`.toLowerCase();
            return (
                (t?.trxId || '').toLowerCase().includes(q) ||
                name.includes(q) ||
                (t?.subDistrict?.district || '').toLowerCase().includes(q)
            );
        });
    }, [data, query]);

    const handleExport = () => {
        const rows = [
            ['Transaction ID', 'Investor Name', 'Commission (5%)', 'Payment Status', 'Transaction Status', 'Date', 'District'],
            ...filtered.map((t) => [
                t?.trxId || '',
                `${t?.investor?.firstName || ''} ${t?.investor?.lastName || ''}`.trim(),
                ((Number(t?.amount) || 0) * 0.05).toString(),
                t?.paymentStatus || '',
                t?.trxStatus || '',
                t?.createdAt || '',
                t?.subDistrict?.district || '',
            ]),
        ];
        const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'commissions.csv';
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div>
            <Card>
                <CardHeader className="grid gap-5" />
                <div className="px-4 sm:px-6 pb-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <div className="w-full sm:w-60">
                        <SearchInput placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} type="text" />
                    </div>
                    <CustomButton variant="outline" onClick={handleExport}>Export</CustomButton>
                </div>
                <CardContent>
                    <div className="overflow-x-auto">
                        <CommissionTable data={filtered} />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
