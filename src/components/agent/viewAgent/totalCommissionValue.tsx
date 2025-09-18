'use client';

import { CardContent } from '@packages/ui';
import { formartToNaira } from '@llh/utils';
import { AgentTypes } from '@llh/_shared/namespace/agents';

interface TotalCommissionProps {
    agent?: AgentTypes;
}

export default function TotalCommission({ agent }: TotalCommissionProps) {
    const totalCommission = agent?.totalCommission || 0;

    return (
        <>
            <CardContent>
                <div className="text-[32px] font-bold">{formartToNaira(Number(totalCommission))}</div>
            </CardContent>
        </>
    );
}
