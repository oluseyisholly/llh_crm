export type AuditLogsTableProps = {
    data: AuditLogTypes[];
};

export type AuditLogTypes = {
    id: string;
    createdAt: string;
    meta: any;
    activity: string;
};
