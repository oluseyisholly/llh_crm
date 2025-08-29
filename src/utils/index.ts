export const formartToNaira = (amount: number): string => {
    try {
        let data = new Intl.NumberFormat('en-NG', {
            style: 'currency',
            currency: 'NGN'
        }).format(amount);

        if (data === '₦NaN') {
            data = 'N/A';
        }
        return data;
    } catch (error) {
        console.error('Error formatting amount:', error);
        return 'N/A';
    }
};
