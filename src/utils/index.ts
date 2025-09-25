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

export const downloadCSV = async (response: any) => {
    const blob = response?.data?.blob as Blob;
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', extractFileName(response?.data?.response.headers));
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

export const extractFileName = (headers: Headers) => {
    // look for Content-Disposition header
    const disposition = headers.get('Content-Disposition');
    let filename = 'download.csv'; // fallback

    if (disposition && disposition.includes('filename=')) {
        filename = disposition.split('filename=')[1].replace(/['"]/g, '');
    }
    return filename;
};

export function formatDateForPostgres(date: Date = new Date()): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // getMonth is 0-based
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

export async function downloadResponseHandler(response: Response) {
    const blob = await response.blob();
    return { blob, response };
}

export function getLastLoggedInTime(_date): string {

    console.log(_date);

    const date = _date ? new Date(_date) : new Date();

    const day = String(date.getDate()).padStart(2, '0');
    const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'pm' : 'am';
    hours = hours % 12;
    hours = hours ? hours : 12; // 0 => 12

    return `${day} ${month} ${year} at ${hours}:${minutes}${ampm}`;
}

export const gender = [
    { id: 'male', name: 'Male' },
    { id: 'female', name: 'Female' }
];

export const requestTypeArrayOptions = [
    {
        value: 'customer',
        label: 'customer'
    },
    {
        value: 'agent',
        label: 'agent'
    },
    {
        value: 'employee',
        label: 'employee'
    },
    {
        value: 'inventory',
        label: 'inventory'
    }
];

export const requestTypeOptionsArrayOptions = [
    {
        value: 'update',
        label: 'Update'
    },
    {
        value: 'create',
        label: 'Creation'
    },
    {
        value: 'delete',
        label: 'Deletion'
    },
    {
        value: 'approve',
        label: 'Approval'
    }
];

export const findRequestType = (value: string | undefined) => {
    return requestTypeArrayOptions.find((item) => item.value === value)?.label || '';
};

export const findRequestTypeOption = (value: string | undefined) => {
    return requestTypeOptionsArrayOptions.find((item) => item.value === value)?.label || '';
};
