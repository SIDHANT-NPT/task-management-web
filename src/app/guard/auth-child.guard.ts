import { inject } from "@angular/core";
import { CanActivateChildFn, Router } from "@angular/router";
import { DataService } from "../service/data.service";
import { firstValueFrom } from "rxjs";

export const authChildGuard: CanActivateChildFn = async (route, state) => {
    const router = inject(Router);
    const dataService = inject(DataService);
    let isNavigate = false;
    const value = await firstValueFrom(dataService.getSharedData())
    
    if(value?.token) {
        return true;
    } else {
        router.navigate(['/login']);
        return false;
    }
}   