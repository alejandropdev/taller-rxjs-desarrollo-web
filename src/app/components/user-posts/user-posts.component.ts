import { Component, Input } from '@angular/core';
import { PostReactions } from '../../models/post.interface';
import { PostWithComments } from '../../models/post-with-comments.model';

@Component({
  selector: 'app-user-posts',
  imports: [],
  templateUrl: './user-posts.component.html',
  styleUrl: './user-posts.component.scss'
})
export class UserPostsComponent {
  @Input() posts: PostWithComments[] = [];

  totalReactions(reactions: PostReactions): number {
    return reactions.likes + reactions.dislikes;
  }
}
