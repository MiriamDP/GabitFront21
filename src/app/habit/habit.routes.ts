import { Routes } from '@angular/router';
import { HabitLayout } from './layout/habit-layout/habit-layout';
import { DashboardPage } from './pages/dashboard-page/dashboard-page';
import { AchievementPage } from './pages/achievement-page/achievement-page';
import { LibraryPage } from './pages/library-page/library-page';
import { EditProfilePage } from './pages/edit-profile-page/edit-profile-page';
import { CommunityPage } from './pages/community-page/community-page';
import { HabitDetailPage } from './pages/habit-detail-page/habit-detail-page';
import { HabitCreationPage } from './pages/habit-creation-page/habit-creation-page';
import { CommunityDetailPage } from './pages/community-detail-page/community-detail-page';

export const habitRoutes: Routes = [
    {path:'', component: HabitLayout, children:[
        {path: 'dashboard', component: DashboardPage, data:{
            title: 'Mis hábitos',
            icon:'target'
        }},
        {path: 'achievements', component: AchievementPage, data:{
            title: 'Logros',
            icon:'trophy'
        }},
        {path: 'library', component: LibraryPage, data:{
            title: 'Biblioteca de hábitos',
            icon:'archive'
        }},
        {path: 'community', component: CommunityPage, data:{
            title: 'Comunidad',
            icon:'users'
        }},
        {path: 'profile', component: EditProfilePage, data:{
            title: 'Mi perfil',
            icon:'user'
        }},
    ]},
    {path:'habit/new', component: HabitCreationPage},
    {path:'habit/:id', component: HabitDetailPage},
    {path:'community/:id', component: CommunityDetailPage},
    {path:'**',redirectTo:'dashboard'}
];

export default habitRoutes;