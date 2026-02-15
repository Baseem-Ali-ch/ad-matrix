import { Routes } from '@angular/router';
import { ExploreComponent } from './pages/explore/explore.component';
import { MyAdsComponent } from './pages/my-ads/my-ads.component';

export const routes: Routes = [
    { path: '', redirectTo: 'explore', pathMatch: 'full' },
    { path: 'explore', component: ExploreComponent },
    { path: 'my-ads', component: MyAdsComponent },
    {
        path: 'admin',
        loadComponent: () => import('./pages/admin-dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent)
    }
];
