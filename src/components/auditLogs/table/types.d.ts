export type AuditLogsTableProps = {
    data: AuditLogTypes[];
};

export type AuditLogTypes = {
    id: string;
    createdAt: string;
    admin: any;
    activity: string;
};
