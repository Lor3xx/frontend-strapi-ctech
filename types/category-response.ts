export interface CategoryResponse {
  data: CategoryDatum[];
  meta: Meta;
}

export interface Meta {
  pagination: Pagination;
}

export interface Pagination {
  start: number;
  limit: number;
  total: number;
}

export interface CategoryDatum {
  id: number;
  documentId: string;
  name: string;
  description?: any;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}