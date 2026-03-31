import { Comment } from './comment.interface';
import { Post } from './post.interface';

/** Vista para mostrar un post con sus comentarios cargados */
export interface PostWithComments {
  post: Post;
  comments: Comment[];
}
