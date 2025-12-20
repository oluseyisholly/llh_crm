'use client';

import AgentCardedTable from '@llh/components/agent/cardedTable';

export default function Page() {

    return (
        <div className="w-full px-4 sm:px-5 lg:px-[70px] py-4 sm:py-5">
            <section className="flex items-center justify-between pb-8 sm:pb-[80px]">
                <h1 className="text-xl sm:text-2xl font-black">Agents</h1>
            </section>

            <section>
                <AgentCardedTable />
            </section>
        </div>
    );
}
