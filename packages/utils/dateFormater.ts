export const formatDate = (isoDate: string): string => {
    const date = new Date(isoDate);

    // Format as "Month Day, Year" (e.g., "August 8, 2025")
    const formattedDate = date.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    });
    return formattedDate;
};

export const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN'
    }).format(amount);
};
