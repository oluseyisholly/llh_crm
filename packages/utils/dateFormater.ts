import { Offer } from '@llh/components/general/_component/types/offers';
import { differenceInCalendarDays } from 'date-fns'; // optional helper lib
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

export const formatDueDate = (offer: Offer) => {
    if (!offer.dueDate) return '';

    const dueDate = new Date(offer.dueDate);
    const today = new Date();

    // Calculate remaining days (difference in whole days)
    const remainingDays = differenceInCalendarDays(dueDate, today);

    if (remainingDays < 0) {
        return 'EXPIRED';
    }

    return `${remainingDays} day${remainingDays !== 1 ? 's' : ''} to offer expiration`;
};
