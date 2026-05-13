import { Routes } from '@angular/router';
import { LandingPage } from './public-pages/landing-page/landing-page';
import { notAuthenticatedGuard,  } from '@auth/guards/not-authenticated-guard';
import { authGuard } from '@auth/guards/auth-guard';
import { PrivacyTerms } from './public-pages/privacy-terms/privacy-terms';
import { UseTerms } from './public-pages/use-terms/use-terms';

export const routes: Routes = [
    {path:'', component: LandingPage, canActivate: [notAuthenticatedGuard]},
    {path:'privacy-terms', component: PrivacyTerms, canActivate: [notAuthenticatedGuard]},
    {path:'use-terms', component: UseTerms, canActivate: [notAuthenticatedGuard]},
    {path:'join', loadChildren:()=>import('./auth/auth.routes'), canActivate: [notAuthenticatedGuard]},
    {path:'my-gabit', loadChildren:()=>import('./habit/habit.routes'), canActivate:[authGuard]},
    {path:'**',redirectTo:''}
];
