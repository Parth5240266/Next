export type UserRole = "admin" | "author" | "reader" | "guest";

export type PostStatus = "draft" | "published";

export type AuthorRequestStatus =
  | "not_requested"
  | "pending"
  | "approved"
  | "rejected";

export type UserStatus = "active" | "suspended" | "banned";

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
  role: UserRole;
  status: UserStatus;
  socialLinks?: {
    twitter?: string;
    github?: string;
    website?: string;
    linkedin?: string;
  };
  joinedAt: string;
  authorRequestStatus?: AuthorRequestStatus;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  postCount: number;
  order: number;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
  postCount: number;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  author: User;
  category: Category;
  tags: Tag[];
  status: PostStatus;
  readTime: number;
  views: number;
  likes: number;
  commentCount: number;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
  featured?: boolean;
}

export interface Comment {
  id: string;
  content: string;
  author: User;
  post: Pick<Post, "id" | "title" | "slug">;
  createdAt: string;
  replies?: Comment[];
  flagged?: boolean;
}

export interface AuthorRequest {
  id: string;
  user: User;
  message: string;
  status: "pending" | "approved" | "rejected";
  requestedAt: string;
  commentCount: number;
  bookmarkCount: number;
}

export interface ActivityItem {
  id: string;
  type: "post_published" | "user_joined" | "comment_added" | "author_requested";
  message: string;
  timestamp: string;
}
