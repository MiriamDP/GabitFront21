import { Routes } from '@angular/router';
import { JoinLayout } from './layout/join-layout/join-layout';
import { LoginPage } from './pages/login-page/login-page';
import { SignUpPage } from './pages/sign-up-page/sign-up-page';

export const authRoutes: Routes = [
    {path:'', component: JoinLayout, children:[
        {path: 'login', component: LoginPage},
        {path: 'sign-up', component: SignUpPage},
    ]},
    {path:'**',redirectTo:'login'}
];

export default authRoutes;