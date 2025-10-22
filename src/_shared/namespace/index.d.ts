export interface AppObject {
    id?: string;
    createdAt?: string | Date;
    updatedAt?: string | Date;
    deletedAt?: string | Date | null;
    isActive?: boolean;
}
export interface IPaymentTerms {
    term: string ;
    termValue: number | null;
    percentage: string;
    dueDate?: string;
    isPaid?: boolean;
    amount?: number;
}

export interface PhaseTypes {
    id: string;
    title: string;
    createdAt: string;
    updatedAt: string;
    deletedAt: null;
}

export type PaymentTermType = {
    term: string;
    termValue: number;
    percentage: string;
    dueDate?: string;
    isPaid?: boolean;
    amount?: number;
};

export interface Option {
    noErrMessage?: boolean;
    noSuccessMessage?: boolean;
    errMessage?: string;
    successMessage?: string;
}

export interface TriggerResponse {
    isLoading?: boolean;
    isSuccess?: boolean;
    isError?: boolean;
    data: boolean;
}
export interface ApiError {
    message: string;
    messages?: string | Record<string, any>;
}

export interface QueryArgs {
    id?: string;
    page?: number;
    perPage?: number;
    limit?: number;
    population?: Array<string> | string;
    user?: string;
    workspace?: string;
    search?: string;
    filter?: Dict;
    all?: boolean;
    archived?: boolean;
    plotId?: string;
    status?: string;
    next?: string;
    prev?: string;
}

export interface plotQueryArgs {
    id?: string;
    district?: string;
    landUse?: string;
    density?: string;
    phase?: string;
    landPreference?: string;
    investorId?: string;
    subDistrictId?: string;
    districtId?: string;
    title?: string;
}

export interface Meta {
    token?: string;
}

export interface ApiSingleResponse<T> {
    meta?: Meta;
    data: T;
    status?: boolean;
    message?: string;
}

export interface ApiRequest {
    id?: string;
    ids?: string[];
    options?: Option;
}

export interface ApiPagination {
    pageInfo: {
        hasNextPage: boolean;
        hasPreviousPage: boolean;
        startCursor: string;
        endCursor: string;
    };
    totalCount: number;
}
export interface ApiArrayResponse<T> {
    meta?: Meta;
    data: ApiArrayPagination<T>;
    status: boolean;
    message?: string;
}

export interface ApiResponse<T> {
    meta?: Meta;
    data: T;
    status: boolean;
    message?: string;
}
export interface ApiArrayPagination<T> {
    edges: T; //update this later
    pageInfo: {
        hasNextPage: boolean;
        hasPreviousPage: boolean;
        startCursor: string;
        endCursor: string;
    };
    totalCount: number;
}

export interface Pagination {
    total: number;
    pageSize?: number;
    current: number;
    onChange: (page: number, pageSize: number) => void;
    showSizeChanger?: boolean;
}

export type PaymentTermType = {
    term: string;
    termValue: number;
    percentage: string;
    dueDate?: string;
    isPaid?: boolean;
    amount?: number;
};
