'use client';
import StatusBar from '@packages/statusBar';
import { Label } from '@packages/ui';
import { AgentTypes } from '@llh/_shared/namespace/agents';

interface AgentProfileProps {
    agent?: AgentTypes;
}

export default function AgentProfile({ agent }: AgentProfileProps) {

    if (!agent) {
        return (
            <div className="flex items-center justify-center py-8">
                <p>No agent data available</p>
            </div>
        );
    }

    return (
        <div>
            <div className="grid grid-cols-2 mt-6">
                <div>
                    <div className="mb-8">
                        <p className="text-[24px] font-[600]">{agent.firstName} {agent.lastName}</p>
                    </div>

                    <div className="mb-8">
                        <Label className="text-black/50">Email Address</Label>
                        <p className="text-[20px] font-[500]">{agent.email || 'N/A'}</p>
                    </div>

                    <div className="mb-8">
                        <Label className="text-black/50">Phone Number</Label>
                        <p className="text-[20px] font-[500]">{agent.phoneNumber || 'N/A'}</p>
                    </div>

                    <div className="mb-8 flex flex-col gap-2">
                        <Label className="text-black/50">Status</Label>
                        <StatusBar variant={agent.isActive ? "verified" : "pending"} />
                    </div>
                </div>
            </div>
        </div>
    );
}
