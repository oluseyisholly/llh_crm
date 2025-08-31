'use client';

import { useGetBalance } from '@llh/hooks/wallet/api';
import { CardContent } from '@packages/ui';
import CustomLoader from '../general/_component/Loader';
import { formartToNaira } from '@llh/utils';

export default function BalanceContent() {
    const { data, isLoading } = useGetBalance();

    console.log(data, 'balance data');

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
