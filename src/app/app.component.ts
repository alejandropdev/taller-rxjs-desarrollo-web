import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { catchError, finalize, forkJoin, map, of, switchMap } from 'rxjs';
import { UserDetailsComponent } from './components/user-details/user-details.component';
import { UserPostsComponent } from './components/user-posts/user-posts.component';
import { CommentsByPostResponse } from './models/comment.interface';
import { PostsByUserResponse } from './models/post.interface';
import { PostWithComments } from './models/post-with-comments.model';
import { User, UsersFilterResponse, UsersListResponse } from './models/user.interface';

const API_BASE = 'https://dummyjson.com';

type LoadResult =
  | { kind: 'notfound' }
  | { kind: 'error'; message: string }
  | { kind: 'success'; user: User; posts: PostWithComments[] };

@Component({
  selector: 'app-root',
  imports: [FormsModule, UserDetailsComponent, UserPostsComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'Búsqueda de perfil';

  /** Valor del formulario de búsqueda */
  usernameSearch = '';

  loading = false;
  notFound = false;
  errorMessage: string | null = null;

  user: User | null = null;
  postsWithComments: PostWithComments[] = [];

  /** Listado completo cuando la búsqueda va vacía (`GET /users`). `null` = no mostrar listado. */
  usersList: User[] | null = null;

  /** Total de usuarios que reporta la API (puede ser mayor que `usersList.length` por paginación). */
  usersTotalFromApi = 0;

  constructor(private readonly http: HttpClient) {}

  onSubmit(): void {
    const username = this.usernameSearch.trim();
    this.resetResults();

    if (!username) {
      this.loadAllUsers();
      return;
    }

    this.loading = true;
    const filterUrl = `${API_BASE}/users/filter?key=username&value=${encodeURIComponent(username)}`;

    this.http
      .get<UsersFilterResponse>(filterUrl)
      .pipe(
        switchMap((res) => {
          if (!res.users.length) {
            return of<LoadResult>({ kind: 'notfound' });
          }
          const user = res.users[0];
          return this.http.get<PostsByUserResponse>(`${API_BASE}/posts/user/${user.id}`).pipe(
            switchMap((pr) => {
              const posts = pr.posts;
              if (!posts.length) {
                return of<LoadResult>({ kind: 'success', user, posts: [] });
              }
              return forkJoin(
                posts.map((p) =>
                  this.http.get<CommentsByPostResponse>(`${API_BASE}/comments/post/${p.id}`).pipe(
                    map((cr) => ({ post: p, comments: cr.comments }))
                  )
                )
              ).pipe(
                map((items) => {
                  const result: LoadResult = { kind: 'success', user, posts: items };
                  return result;
                })
              );
            })
          );
        }),
        catchError((err: unknown) => {
          const message = this.resolveHttpErrorMessage(err);
          return of<LoadResult>({ kind: 'error', message });
        }),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe((result) => this.applyLoadResult(result));
  }

  /** Búsqueda vacía: carga el listado de usuarios desde la API (paginado; hasta 100 por página). */
  private loadAllUsers(): void {
    this.loading = true;
    this.http
      .get<UsersListResponse>(`${API_BASE}/users?limit=100`)
      .pipe(
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe({
        next: (res) => {
          this.usersList = res.users;
          this.usersTotalFromApi = res.total;
        },
        error: (err: unknown) => {
          this.errorMessage = this.resolveHttpErrorMessage(err);
          this.usersList = null;
        }
      });
  }

  private resetResults(): void {
    this.notFound = false;
    this.errorMessage = null;
    this.user = null;
    this.postsWithComments = [];
    this.usersList = null;
    this.usersTotalFromApi = 0;
  }

  private resolveHttpErrorMessage(err: unknown): string {
    if (err instanceof HttpErrorResponse) {
      if (err.error && typeof err.error === 'object' && 'message' in err.error) {
        const m = (err.error as { message?: unknown }).message;
        if (typeof m === 'string') {
          return m;
        }
      }
      if (err.status === 0) {
        return 'No hay conexión o el servidor no responde.';
      }
      return err.message || 'No se pudo completar la búsqueda.';
    }
    if (err && typeof err === 'object' && 'message' in err && typeof (err as { message: unknown }).message === 'string') {
      return (err as { message: string }).message;
    }
    return 'No se pudo completar la búsqueda. Intenta de nuevo.';
  }

  private applyLoadResult(result: LoadResult): void {
    switch (result.kind) {
      case 'notfound':
        this.notFound = true;
        break;
      case 'error':
        this.errorMessage = result.message;
        break;
      case 'success':
        this.user = result.user;
        this.postsWithComments = result.posts;
        break;
    }
  }
}
