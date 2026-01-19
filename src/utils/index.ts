import { PlotNameSpace } from '@llh/_shared/namespace/plot';
import { Phase } from '@llh/types/types';
import html2pdf from 'html2pdf.js';
import { toast } from 'sonner';

export const generatePDFBlob = async (element: HTMLElement) => {
    const options: any = {
        margin: 0.5,
        filename: 'myfile.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };

    // outputPdf("blob") gives you a real Blob object
    return html2pdf().set(options).from(element).outputPdf('blob');
};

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

export function formatNumber(value: number): string {
    return new Intl.NumberFormat().format(value);
}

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

export const downloadfile = async (blob: Blob, fileName: string) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', fileName);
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

export const blobToFile = (blob: Blob, fileName: string): File => {
    return new File([blob], fileName, { type: 'application/pdf' });
};

// utils/sanitizeColors.ts
// utils/sanitizeColors.ts
export function sanitizeColors(root: HTMLElement) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT);

    while (walker.nextNode()) {
        const el = walker.currentNode as HTMLElement;
        const style = window.getComputedStyle(el);

        // Replace text color
        if (
            style.color.includes('lab(') ||
            style.color.includes('lch(') ||
            style.color.includes('oklab') ||
            style.color.includes('oklch')
        ) {
            el.style.color = 'rgb(0,0,0)'; // plain black
        }

        // Replace background color
        if (
            style.backgroundColor.includes('lab(') ||
            style.backgroundColor.includes('lch(') ||
            style.backgroundColor.includes('oklab') ||
            style.backgroundColor.includes('oklch')
        ) {
            el.style.backgroundColor = 'rgb(255,255,255)'; // plain white
        }

        // Replace border colors
        if (
            style.borderColor.includes('lab(') ||
            style.borderColor.includes('lch(') ||
            style.borderColor.includes('oklab') ||
            style.borderColor.includes('oklch')
        ) {
            el.style.borderColor = 'rgb(209,213,219)'; // Tailwind gray-300
        }

        // Replace box shadow
        if (
            style.boxShadow.includes('lab(') ||
            style.boxShadow.includes('lch(') ||
            style.boxShadow.includes('oklab') ||
            style.boxShadow.includes('oklch')
        ) {
            el.style.boxShadow = 'none';
        }

        // Replace text shadow
        if (
            style.textShadow.includes('lab(') ||
            style.textShadow.includes('lch(') ||
            style.textShadow.includes('oklab') ||
            style.textShadow.includes('oklch')
        ) {
            el.style.textShadow = 'none';
        }

        // Replace SVG fills & strokes
        if (
            style.fill.includes('lab(') ||
            style.fill.includes('lch(') ||
            style.fill.includes('oklab') ||
            style.fill.includes('oklch')
        ) {
            el.style.fill = 'rgb(0,0,0)';
        }
        if (
            style.stroke.includes('lab(') ||
            style.stroke.includes('lch(') ||
            style.stroke.includes('oklab') ||
            style.stroke.includes('oklch')
        ) {
            el.style.stroke = 'rgb(0,0,0)';
        }
    }
}

export function getLastLoggedInTime(_date): string {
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

export const termsData: TermOptionType[] = [
    {
        term: 'Initial deposit',
        termValue: '0'
    },
    {
        term: 'Month 1',
        termValue: '1'
    },
    {
        term: 'Month 2',
        termValue: '2'
    },
    {
        term: 'Month 3',
        termValue: '3'
    },
    {
        term: 'Month 4',
        termValue: '4'
    },
    {
        term: 'Month 5',
        termValue: '5'
    },
    {
        term: 'Month 6',
        termValue: '6'
    },
    {
        term: 'Month 7',
        termValue: '7'
    },
    {
        term: 'Month 8',
        termValue: '8'
    },
    {
        term: 'Month 9',
        termValue: '9'
    },
    {
        term: 'Month 10',
        termValue: '10'
    },
    {
        term: 'Month 11 ',
        termValue: '11'
    },
    {
        term: 'Month 12 ',
        termValue: '12'
    },
    {
        term: 'Month 18 ',
        termValue: '18'
    },
    {
        term: 'on handover of land',
        termValue: 'null'
    }
];

type TermOptionType = {
    term: string;
    termValue: string;
};

export const findTermDataByTermValue = (termsData: TermOptionType[], termValue: string) => {
    return termsData.find((item) => item.termValue === termValue);
};

export async function downloadFile1(url: string, filename: string = 'file') {
    try {
        const response = await fetch(url, { method: 'GET' });
        if (!response.ok) {
            throw new Error(`Failed to fetch file: ${response.status} ${response.statusText}`);
        }

        const blob = await response.blob();
        const blobUrl = window.URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = filename; // ensures it's downloaded, not opened
        document.body.appendChild(link);
        link.click();

        // cleanup
        document.body.removeChild(link);
        window.URL.revokeObjectURL(blobUrl);
    } catch (error: any) {
        console.error('Download failed:', error);
        toast.error(error?.message || 'Download failed');
    }
}

export const handlePhaseSelectMapping = (data: Phase[]) => {
    return data.map((phase) => ({
        title: phase.title,
        id: phase.id
    }));
};

export const handleDistrictSelectMapping = (data: PlotNameSpace.IDistrict[]) => {
    return data.map((district) => ({
        title: district.name,
        id: district.id
    }));
};

export const popOverStyles = {
    popover: (base: any) => ({
        ...base,
        backgroundColor: '#fff',
        borderRadius: '5px',
        padding: '20px 50px',
        boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.25), 0px 2px 8px rgba(0, 0, 0, 0.15)',
        color: 'black',
        maxWidth: 500
    }),
    maskArea: (base: any) => ({
        ...base,
        rx: 12 // rounded highlight area
    }),
    dot: (base: any, state: any) => ({
        ...base,
        width: 10,
        height: 10,
        display: 'none',
        borderRadius: '50%',
        backgroundColor: state.current ? '#4F7FFF' : '#777',
        opacity: state.current ? 1 : 0.35
    }),
    badge: (base: any) => ({
        ...base,
        backgroundColor: '#4F7FFF',
        color: '#fff',
        fontWeight: 600,
        padding: '4px 10px',
        borderRadius: '8px',
        display: 'none'
    }),
    close: (base: any) => ({
        ...base,
        color: '#fff',
        opacity: 0.7,
        fontSize: '18px'
    }),
    arrow: (base: any) => ({
        ...base,
        color: '#111' // arrow matches popover background
    })
};
