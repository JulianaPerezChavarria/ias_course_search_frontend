import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable, tap } from "rxjs";
import { enviroment } from "../../../enviroments/enviroment";
import { AuthPort } from "../../domain/ports/auth.port";
import { AuthResponse, LoginCredentials } from "../../domain/models/auth.model";

@Injectable({providedIn: 'root'})
export class AuthAdapter implements AuthPort {

    private readonly TOKEN_KEY = 'auth_token';
    private readonly baseUrl = `${enviroment.apiUrl}/auth`;

    constructor(private http: HttpClient) {}

    login(credentials: LoginCredentials): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(`${this.baseUrl}/login`, credentials).pipe(
            tap(response => {
                localStorage.setItem(this.TOKEN_KEY, response.token);
            })
        );
    }
    
    logout(): void {
        localStorage.removeItem(this.TOKEN_KEY);
    }

    getToken(): string | null {
        return localStorage.getItem(this.TOKEN_KEY);
    }

    isAuthenticated(): boolean {
        return !!this.getToken();
    }
}