export type AgentTableProps = {
    data: AgentTypes[];
};

export type AgentTypes = {
    id: string;
    lastName: string;
    firstName: string;
    email: any;
    phoneNumber?: string;
    gender?: string;
    roleId: string;
    password?: string;
};
