export default function StatusBar({
    variant
}: {
    variant: 'recieved' | 'pending' | 'failed' | 'success' | 'in-progress' | 'verified';
}) {
    const variants = {
        recieved: {
            text: 'Recieved',
            className: 'bg-green-100 text-green-800',
            className2: 'bg-green-800'
        },
        pending: {
            text: 'Recieved',
            className: 'bg-green-100 text-green-800',
            className2: 'bg-green-800'
        },
        failed: {
            text: 'Recieved',
            className: 'bg-green-100 text-green-800',
            className2: 'bg-green-800'
        },
        success: {
            text: 'success',
            className: 'bg-green-100 text-green-800',
            className2: 'bg-green-800'
        },
        verified: {
            text: 'success',
            className: 'bg-green-100 text-green-800',
            className2: 'bg-green-800'
        },
        'in-progress': {
            text: 'Recieved',
            className: 'bg-green-100 text-green-800',
            className2: 'bg-green-800'
        }
    };
    return (
        <div
            className={`px-2 py-[1px] w-fit  inline-flex justify-center gap-[5px] items-center rounded-[50px] text-sm font-medium ${variants[variant].className}`}
        >
            <span className={`inline-block  h-2 w-2 rounded-full ${variants[variant].className2}`}></span>
            <div className="flex pb-[2px] capitalize">{variants[variant].text}</div>
        </div>
    );
}
