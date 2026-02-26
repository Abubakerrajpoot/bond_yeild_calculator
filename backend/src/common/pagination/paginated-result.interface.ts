export interface IPaginationMeta {
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
}

export interface IPaginatedResult<TData> {
    data: TData[];
    meta: IPaginationMeta;
}
