// utils/fileProcessor.ts
interface ProcessFilesOptions {
    currentFiles: (File | string)[];
    previousUrls?: string[];
    uploadMany: (files: File[]) => Promise<string[]>;
    onDelete?: (deletedUrls: string[]) => string | Promise<string>;
}

let baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || '';
export const uploadMany = async (files: File[]): Promise<string[]> => {
    const form = new FormData();
    files.forEach((file) => {
        form.append('files', file); // append each file individually
    });
    baseUrl = baseUrl.replace('/v1', '');
    const res = await fetch(`${baseUrl}/upload-files`, {
        method: 'POST',
        body: form
    });

    if (!res.ok) {
        throw new Error('Failed to upload files');
    }

    const data = await res.json();
    console.log({ data });

    // assuming your backend returns an array of uploaded urls
    return data.data.map((d: string) => d);
};

export const processFiles = async ({
    currentFiles,
    previousUrls = [],
    uploadMany,
    onDelete
}: ProcessFilesOptions): Promise<string[]> => {
    // Separate into new vs old
    const newFiles = currentFiles.filter((f) => f instanceof File) as File[];
    const keptUrls = currentFiles.filter((f) => typeof f === 'string') as string[];

    // Upload new ones
    let uploaded: string[] = [];
    if (newFiles.length > 0) {
        uploaded = await uploadMany(newFiles);
    }

    // Final URLs
    const finalUrls = [...keptUrls, ...uploaded];

    // Detect deleted (optional cleanup)
    const deletedUrls = previousUrls.filter((url) => !finalUrls.includes(url));
    if (deletedUrls.length > 0 && onDelete) {
        await onDelete(deletedUrls);
    }

    return finalUrls;
};

export const deleteFiles = async (urls: string[]): Promise<string> => {
    if (urls.length === 0) return 'No files to delete';
    const secureUrl = urls[0];
    baseUrl = baseUrl.replace('/v1', '');
    const res = await fetch(`${baseUrl}/delete-uploaded-files`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ secureUrl })
    });

    if (!res.ok) {
        throw new Error('Failed to delete files');
    }
    const data = await res.json();
    return data.data.message;
};

export function getFileExtension(url) {
    try {
        const parts = url.split('?')[0].split('#')[0]; // remove query and hash
        const lastDot = parts.lastIndexOf('.');
        if (lastDot === -1) return '';
        return parts.slice(lastDot); // includes the dot
    } catch (e) {
        return '';
    }
}
