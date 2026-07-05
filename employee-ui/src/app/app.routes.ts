import { Routes } from '@angular/router';
import { Login} from './features/auth/login/login';
import { EmployeeList } from './features/employee/employee-list/employee-list';
import { EmployeeForm } from './features/employee/employee-form/employee-form';
import {Dashboard} from './features/dashboard/dashboard';
import { authGuard } from './core/guards/auth-guard';


export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: Login },
    {path: 'dashboard', component: Dashboard,canActivate:[authGuard]},
    { path: 'employees', component: EmployeeList,canActivate:[authGuard] },
    { path: 'employee/add', component: EmployeeForm,canActivate:[authGuard] },
    { path: 'employee/edit/:id', component: EmployeeForm,canActivate:[authGuard] },
    { path: '**', redirectTo: 'login'}
];
