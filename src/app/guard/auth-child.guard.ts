import { inject } from "@angular/core";
import { CanActivateChildFn, Router } from "@angular/router";

export const authChildGuard: CanActivateChildFn = (route, state) => {
    const router = inject(Router);
    return true;
}