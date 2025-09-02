export type InvestorFilter = {
    columnKey: string;
    label: string;
    options: { label: string; value: string }[];
};

export const investorFilters: InvestorFilter[] = [
    {
        columnKey: 'status',
        label: 'Filters',
        options: [
            { label: 'Pending', value: 'pending' },
            { label: 'Paid fully', value: 'paid-fully' },
            { label: 'Paid part', value: 'part-partly' }
        ]
    }
];
export const transactionFilters: InvestorFilter[] = [
    {
        columnKey: 'status',
        label: 'Status',
        options: [
            { label: 'Received', value: 'received' },
            { label: 'Pending', value: 'pending' },
            { label: 'Failed', value: 'failed' }
        ]
    }
];
