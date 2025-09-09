import AgentCardedTable from '@llh/components/agent/cardedTable';
// import { Card, CardHeader, CardTitle } from '../../../../../packages';

export default function Page() {
    return (
        <div className="w-full px-[5px] lg:px-[70px] py-5">
            <section className="flex items-center justify-between pb-[80px]">
                <h1 className="text-2xl font-semibold">Agents</h1>
            </section>

            <section>
                <AgentCardedTable />
            </section>
        </div>
    );
}
