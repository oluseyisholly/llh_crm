'use client';

import { useGetBalance } from '@llh/hooks/wallet/api';
import { CardContent } from '@packages/ui';
import CustomLoader from '@llh/components/general/_component/Loader';
import { formartToNaira } from '@llh/utils';

export default function TotalTransactionValue() {
    const { data, isLoading } = useGetBalance();

    return (
        <>
            <CardContent>
                {isLoading ? (
                    <CustomLoader className={'justify-start'} />
                ) : (
                    <div className="text-[32px]  font-bold">{formartToNaira(data ? data.totalBalance : 0)}</div>
                )}
            </CardContent>
        </>
    );
}
