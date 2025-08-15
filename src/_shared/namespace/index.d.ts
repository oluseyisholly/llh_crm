export interface AppObject {
    id: string;
    id: string;
    createdAt?: string | Date;
    updatedAt?: string | Date;
    deletedAt?: string | Date | null;
    isActive?: boolean;
}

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
    population?: Array<string> | string;
    user?: string;
    workspace?: string;
    search?: string;
    filter?: Dict;
    all?: boolean;
    archived?: boolean;
}

export interface Meta {
    token?: string;
}

export interface ApiResponse<T> {
    meta?: Meta;
    data: T;
    status: boolean;
    message?: string;
}

export interface ApiRequest {
    id?: string;
    ids?: string[];
    options: Option;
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

export interface Pagination {
    total: number;
    pageSize?: number;
    current: number;
    onChange: (page: number, pageSize: number) => void;
    showSizeChanger?: boolean;
}
