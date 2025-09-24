export interface User {
  id: string;
  username: string;
  role: string;
  fullName: string;
  email: string;
  department: string;
  loginTime: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  loginError: string | null;
}