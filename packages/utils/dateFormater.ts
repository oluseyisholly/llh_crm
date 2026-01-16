import { Offer } from '@llh/components/general/_component/types/offers';
import { differenceInCalendarDays } from 'date-fns'; // optional helper lib
export const formatDate = (isoDate: string): string => {
    if (!isoDate) return 'N/A';
    const date = new Date(isoDate);

    // Validate date
    if (isNaN(date.getTime())) {
        return 'N/A';
    }

    // Format as "Month Day, Year" (e.g., "August 8, 2025")
    const formattedDate = date.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    });
    return formattedDate;
};

// Format date as "14-Jan-26" (day-month-year)
export const formatDateShort = (isoDate: string): string => {
    if (!isoDate) return 'N/A';
    const date = new Date(isoDate);

    // Validate date
    if (isNaN(date.getTime())) {
        return 'N/A';
    }

    const day = date.getDate();
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const month = monthNames[date.getMonth()];
    const year = date.getFullYear().toString().slice(-2);
    return `${day}-${month}-${year}`;
};

export function formatDateTime(inputDate, relativeThresholdHours = 24) {
    // Convert input to Date object
    const date = new Date(inputDate) as any;
    const now = new Date() as any;

    // Validate input date
    if (isNaN(date.getTime())) {
        return 'N/A';
    }

    // Calculate time difference in milliseconds
    const diffMs = now - date;
    const diffSeconds = Math.floor(diffMs / 1000);
    const diffMinutes = Math.floor(diffSeconds / 60);
    const diffHours = Math.floor(diffMinutes / 60);
    // const diffDays = Math.floor(diffHours / 24);

    // If within the relative threshold (e.g., 24 hours), return relative time
    if (diffHours < relativeThresholdHours) {
        if (diffMinutes < 1) {
            return `${diffSeconds}s ago`;
        } else if (diffMinutes < 60) {
            return `${diffMinutes}m ago`;
        } else {
            return `${diffHours}hr${diffHours === 1 ? '' : 's'} ago`;
        }
    }

    // Otherwise, return formatted date-time (e.g., "11/12/2024 2:32am")
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
    const day = String(date.getDate()).padStart(2, '0');
    const year = date.getFullYear();
    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'pm' : 'am';
    hours = hours % 12 || 12; // Convert to 12-hour format

    return `${month}/${day}/${year} ${hours}:${minutes}${ampm}`;
}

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
