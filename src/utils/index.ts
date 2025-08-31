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
        console.log(error);
        return 'N/A';
    }
};

export const downloadCSV = async (blob) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'transactions.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

export function formatDateForPostgres(date: Date = new Date()): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // getMonth is 0-based
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}
