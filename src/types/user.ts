export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
}

export interface AsyncState<T> {
  data: T;
  loading: boolean;
  error: string | null;
}
