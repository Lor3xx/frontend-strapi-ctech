import { Post } from "../types/post";
import { PostCategoryResponse } from "../types/post-category-response";
import { PostTagResponse } from "../types/post-tag-response";

export const BASE_URL = "http://localhost:1337/api";
export const MEDIA_URL = "http://localhost:1337";

export async function getCategories() {
    const res = await fetch(
        `${BASE_URL}/categories?pagination[limit]=5`
    );

    const data = await res.json();
    return data.data ?? [];
}

export async function getTags() {
    const res = await fetch(
        `${BASE_URL}/tags?pagination[limit]=5`
    );

    const data = await res.json();
    return data.data ?? [];
}

export async function getLastPosts(n: number = 3) {
    const res = await fetch(
        `${BASE_URL}/posts?pagination[limit]=${n}`
    );
    const data = await res.json();
    return data.data ?? [];
}

export async function getPosts(): Promise<Post[]> {
    const res = await fetch(
        `${BASE_URL}/posts?populate=*&pagination[limit]=10`
    );
    const data = await res.json();
    const posts: Post[] = data.data?.map((post: any) => {
        return {
            id: post.id,
            documentId: post.documentId,
            title: post.title,
            excerpt: post.excerpt,
            content: post.content,
            date: post.date,
            images: post.images?.map((image: any) => {
                return {
                    id: image.id,
                    name: image.name,
                    alt: image.alternativeText? image.alternativeText : image.name,
                    url: `${MEDIA_URL}${image.url}`,
                }
            }) ?? [],
            categories: post.categories?.map((category: any) => {
                return {
                    id: category.documentId,
                    name: category.name,
                    description: category.description,
                }
            }) ?? [],
            tags: post.tags?.map((tag: any) => {
                return {
                    id: tag.documentId,
                    name: tag.name,
                }
            }) ?? [],
        }
    }) ?? [];

    return posts;
}

export async function getPost(documentId: string): Promise<Post> {
    const res = await fetch(
        `${BASE_URL}/posts/${documentId}?populate=*`
    );
    const data = await res.json();
    const rawPost = data.data;

    if (!rawPost) {
        throw new Error("Post not found: " + documentId);
    }

    const post: Post = {
        id: rawPost.id,
        documentId: rawPost.documentId,
        title: rawPost.title,
        excerpt: rawPost.excerpt,
        content: rawPost.content,
        date: rawPost.date,
        images: rawPost.images?.map((image: any) => {
            return {
                id: image.id,
                name: image.name,
                alt: image.alternativeText ? image.alternativeText : image.name,
                url: `${MEDIA_URL}${image.url}`,
            }
        }) ?? [],
        categories: rawPost.categories?.map((category: any) => {
            return {
                id: category.documentId,
                name: category.name,
                description: category.description,
            }
        }) ?? [],
        tags: rawPost.tags?.map((tag: any) => {
            return {
                id: tag.documentId,
                name: tag.name,
            }
        }) ?? [],
    };

    return post;
}


export const getPostsByCategory = async (categoryId: string) => {
    const response = await fetch(
        `${BASE_URL}/categories/${categoryId}?populate=posts`
    );
    const data: PostCategoryResponse = await response.json();
    const category = {
        name : data.data?.name ?? "",
        posts: data.data?.posts.map((post: any) => {
            return {
                id: post.id,
                documentId: post.documentId,
                title: post.title,
                excerpt: post.excerpt,
                content: post.content,
                date: post.date,
            }
        }) ?? [],
    };

    return category;
};

export const getPostsByTag = async (tagId: string)=> {
    const response = await fetch(
        `${BASE_URL}/tags/${tagId}?populate=posts`
    );
    const data: PostTagResponse = await response.json();
    const tag = {
        name : data.data?.name ?? "",
        posts: data.data?.posts.map((post: any) => {
            return {
                id: post.id,
                documentId: post.documentId,
                title: post.title,
                excerpt: post.excerpt,
                content: post.content,
                date: post.date,
            }
        }) ?? [],
    }
    return tag;

};