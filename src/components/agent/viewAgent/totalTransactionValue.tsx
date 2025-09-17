'use client';

import { CardContent } from '@packages/ui';
import { formartToNaira } from '@llh/utils';
import { AgentTypes } from '@llh/_shared/namespace/agents';

interface TotalTransactionValueProps {
    agent?: AgentTypes;
    totalTransactionValue?: number;
}

export default function TotalTransactionValue({ agent, totalTransactionValue }: TotalTransactionValueProps) {
    // Use the calculated total from filtered transactions, fallback to backend value
    const totalTransactions = totalTransactionValue || Number(agent?.totalTransactions) || 0;

    return (
        <>
            <CardContent>
                <div className="text-[32px] font-bold">{formartToNaira(totalTransactions)}</div>
            </CardContent>
        </>
    );
}
