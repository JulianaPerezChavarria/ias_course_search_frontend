import { HttpInterceptor, HttpInterceptorFn } from "@angular/common/http";
import { inject } from "@angular/core"; 
import { AuthAdapter } from "../../infrastructure/adapters/auth.adapter";

export const AuthInterceptor: HttpInterceptorFn = (req, next) => { 
    const authAdapter = inject(AuthAdapter);
    const token = authAdapter.getToken();

    if (token) {
        const clonedReq = req.clone({
            headers: req.headers.set('Authorization', `Bearer ${token}`)
        });
        return next(clonedReq);
    }
    return next(req);
}