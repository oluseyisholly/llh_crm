'use client';
import { AgentTypes } from '@llh/_shared/namespace/agents';
import ContentBody from '@llh/app/(app)/(dashboard)/body';
import ViewEmployeeDetails from '@llh/components/management/view';

interface AgentProfileProps {
    agent?: AgentTypes;
}

export default function AgentProfile(_props: AgentProfileProps) {
    return (
        <div className="w-full ">
            <ContentBody>
                <ViewEmployeeDetails />
            </ContentBody>
        </div>
    );
}
