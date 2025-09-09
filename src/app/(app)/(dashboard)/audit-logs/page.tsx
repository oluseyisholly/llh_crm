import AuditLogsCardedTable from '@llh/components/auditLogs/cardedTable';
import React from 'react';

const AuditLogs = () => {
    return (
        <div className="w-full px-[5px] lg:px-[70px] py-5">
            <section className="flex items-center justify-between pb-[80px]">
                <h1 className="text-2xl font-semibold">Audit Logs</h1>
            </section>
            <section>
                <AuditLogsCardedTable />
            </section>
        </div>
    );
};

export default AuditLogs;
