import { Inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { AuthAdapter } from "../../infrastructure/adapters/auth.adapter"; 

export const AuthGuard: CanActivateFn = () => {
    const authAdapter = Inject(AuthAdapter);
    const router = Inject(Router);

    if (authAdapter.isAuthenticated()) {
        return true;
    }

    router.navigate(['/login']);
    return false;
}