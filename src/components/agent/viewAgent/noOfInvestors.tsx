'use client';

import { CardContent } from '@packages/ui';
import { AgentTypes } from '@llh/_shared/namespace/agents';

interface NoOfInvestorsProps {
    agent?: AgentTypes;
    investorCount?: number; // Accept investor count as prop
}

export default function NoOfInvestors({ agent, investorCount = 0 }: NoOfInvestorsProps) {
    return (
        <>
            <CardContent>
                <div className="text-[32px] font-bold">{investorCount}</div>
            </CardContent>
        </>
    );
}
