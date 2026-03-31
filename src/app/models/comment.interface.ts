/** Usuario embebido en comentario (DummyJSON) */
export interface CommentUser {
  id: number;
  username: string;
  fullName: string;
}

/** Comentario según https://dummyjson.com/docs/comments */
export interface Comment {
  id: number;
  body: string;
  postId: number;
  likes?: number;
  user: CommentUser;
}

/** Respuesta de GET /comments/post/:id */
export interface CommentsByPostResponse {
  comments: Comment[];
  total: number;
  skip: number;
  limit: number;
}
