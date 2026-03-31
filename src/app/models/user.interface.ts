/** Usuario según https://dummyjson.com/docs/users */
export interface User {
  id: number;
  firstName: string;
  lastName: string;
  maidenName?: string;
  age?: number;
  gender?: string;
  email: string;
  phone?: string;
  username: string;
  password?: string;
  birthDate?: string;
  image?: string;
  bloodGroup?: string;
  height?: number;
  weight?: number;
  eyeColor?: string;
  ip?: string;
  macAddress?: string;
  university?: string;
  ein?: string;
  ssn?: string;
  userAgent?: string;
  role?: string;
}

/** Respuesta de GET /users/filter */
export interface UsersFilterResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}

/** Respuesta de GET /users (listado paginado) */
export interface UsersListResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}
