export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
  requestId?: string;
}

export interface PageParams {
  page: number;
  pageSize: number;
}

export interface PageResult<T> extends PageParams {
  rows: T[];
  total: number;
}
