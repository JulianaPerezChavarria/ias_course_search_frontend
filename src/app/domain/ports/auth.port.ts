import { Observable } from "rxjs";
import { AuthResponse, LoginCredentials } from "../models/auth.model";

export abstract class AuthPort {
  abstract login(credentials: LoginCredentials): Observable<AuthResponse>;
  abstract logout(): void;
  abstract getToken(): string | null;
  abstract isAuthenticated(): boolean;
}