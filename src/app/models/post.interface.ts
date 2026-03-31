/** Reacciones de un post (DummyJSON) */
export interface PostReactions {
  likes: number;
  dislikes: number;
}

/** Post según https://dummyjson.com/docs/posts */
export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
  tags?: string[];
  reactions: PostReactions;
  views?: number;
}

/** Respuesta de GET /posts/user/:id */
export interface PostsByUserResponse {
  posts: Post[];
  total: number;
  skip: number;
  limit: number;
}
