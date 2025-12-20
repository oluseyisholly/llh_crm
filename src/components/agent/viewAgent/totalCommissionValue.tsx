'use client';

import { CardContent } from '@packages/ui';
import { formartToNaira } from '@llh/utils';
import { AgentTypes } from '@llh/_shared/namespace/agents';

interface TotalCommissionProps {
    agent?: AgentTypes;
}

export default function TotalCommission({ agent }: TotalCommissionProps) {
    const totalTransactions = Number(agent?.totalTransactions) || 0;
    const totalCommission = totalTransactions * 0.05; // 5%

    return (
        <>
            <CardContent>
                <div className="text-2xl sm:text-[32px] font-bold break-words">{formartToNaira(Number(totalCommission))}</div>
            </CardContent>
        </>
    );
}
