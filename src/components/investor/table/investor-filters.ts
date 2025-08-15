export type InvestorFilter = {
    columnKey: string;
    label: string;
    options: { label: string; value: string }[];
};

export const investorFilters: InvestorFilter[] = [
    {
        columnKey: 'status',
        label: 'Status',
        options: [
            { label: 'Pending', value: 'pending' },
            { label: 'Paid fully', value: 'paid' },
            { label: 'Paid part', value: 'part' }
        ]
    }
];
