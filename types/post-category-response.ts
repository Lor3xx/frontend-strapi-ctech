export interface PostCategoryResponse {
  data: Data;
  meta: Meta;
}

export interface Meta {
}

export interface Data {
  id: number;
  documentId: string;
  name: string;
  description?: any;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  posts: Post[];
}

export interface Post {
  id: number;
  documentId: string;
  title: string;
  excerpt: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  date: string;
}