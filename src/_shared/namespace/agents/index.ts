export type AgentTableProps = {
    data: AgentTypes[];
};

export type AgentTypes = {
    id: string;
    lastName: string;
    firstName: string;
    email: string;
    phoneNumber: string;
    city?: string;
    country?: string;
    agentCode?: string;
    role: string;
    roleData: {
        name: string;
    };
    roleId: string;
    createdAt: string;
    isActive: boolean;
    totalCommission?: string;
    totalTransactions?: string;
};
