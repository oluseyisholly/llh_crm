import { APIResponse } from '@llh/types/types';
import { Button } from '@packages/ui';

function CursorPagination({ totalCount, pageInfo, onChange }: APIResponse) {
    return (
        <nav
            className="flex flex-col items-center justify-between px-2 py-2 space-y-2 sm:flex-row sm:space-y-0"
            role="navigation"
            aria-label="Table pagination"
        >
            <div className="w-full text-sm text-center text-muted-foreground sm:w-auto sm:text-left" aria-live="polite">
                Total {totalCount} results
            </div>
            <div
                className="flex justify-center w-full space-x-2 sm:w-auto sm:justify-end"
                role="group"
                aria-label="Pagination controls"
            >
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onChange && onChange('prev', pageInfo?.startCursor || '')}
                    disabled={!pageInfo?.hasPreviousPage}
                    aria-label={`Go to previous page`}
                >
                    Previous
                </Button>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onChange && onChange('next', pageInfo?.endCursor || '')}
                    disabled={!pageInfo?.hasNextPage}
                    aria-label={`Go to next page`}
                >
                    Next
                </Button>
            </div>
        </nav>
    );
}

export default CursorPagination;
