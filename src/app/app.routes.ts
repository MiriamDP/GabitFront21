import { Routes } from '@angular/router';
import { LandingPage } from './public-pages/landing-page/landing-page';
import { notAuthenticatedGuard,  } from '@auth/guards/not-authenticated-guard';
import { authGuard } from '@auth/guards/auth-guard';

export const routes: Routes = [
    {path:'', component: LandingPage, canActivate: [notAuthenticatedGuard]},
    {path:'join', loadChildren:()=>import('./auth/auth.routes'), canActivate: [notAuthenticatedGuard]},
    {path:'my-gabit', loadChildren:()=>import('./habit/habit.routes'), canActivate:[authGuard]},
    {path:'**',redirectTo:''}
];
