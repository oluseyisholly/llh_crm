export default function StatusBar({
    variant = 'success'
}: {
    variant: string | 'recieved' | 'pending' | 'failed' | 'success' | 'in-progress' | 'verified';
}) {
    const variants = {
        recieved: {
            text: 'Recieved',
            className: 'bg-green-100 text-green-800',
            className2: 'bg-green-800'
        },
        pending: {
            text: 'Pending',
            className: 'bg-[#FFF0DC] text-[#996C2F]',
            className2: 'bg-[#996C2F]'
        },
        failed: {
           text: 'Failed',
            className: 'bg-[#FFE1E6] text-[#D62F4B]',
            className2: 'bg-[#D62F4B]'
        },
        success: {
            text: 'success',
            className: 'bg-green-100 text-green-800',
            className2: 'bg-green-800'
        },
        verified: {
            text: 'verified',
            className: 'bg-green-100 text-green-800',
            className2: 'bg-green-800'
        },
        'in-progress': {
            text: 'In progress',
            className: 'bg-green-100 text-green-800',
            className2: 'bg-green-800'
        },
        'declined': {
            text: 'Declined',
            className: 'bg-[#FFE1E6] text-[#D62F4B]',
            className2: 'bg-[#D62F4B]'
        },
        'done': {
            text: 'Done',
            className: 'bg-[#CCE6E6] text-[#006666]',
            className2: 'bg-[#006666]'
        },
        noStatus: {
            text: 'Recieved',
            className: 'bg-green-100 text-green-800',
            className2: 'bg-green-800'
        }
    };

    const selectedVariant = variants[variant] || variants['noStatus'];
    return (
        <div
            className={`px-2 py-[1px] w-fit  inline-flex justify-center gap-[5px] items-center rounded-[50px] text-sm font-medium ${selectedVariant.className}`}
        >
            <span className={`inline-block  h-2 w-2 rounded-full ${selectedVariant.className2}`}></span>
            <div className="flex pb-[2px] capitalize">{selectedVariant.text}</div>
        </div>
    );
}
