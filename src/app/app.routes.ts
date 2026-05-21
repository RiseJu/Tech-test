import { Routes } from '@angular/router';

import { LoginComponent } from './features/auth/login/login.component';
import { EmployeeListComponent } from './features/employees/employee-list/employee-list.component';
import { EmployeeAddComponent } from './features/employees/employee-add/employee-add.component';
import { EmployeeDetailComponent } from './features/employees/employee-detail/employee-detail.component';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: LoginComponent
  },

  {
    path: 'employees',
    component: EmployeeListComponent
  },

  {
    path: 'employees/add',
    component: EmployeeAddComponent
  },

  {
    path: 'employees/edit/:id',
    component: EmployeeAddComponent
  },

  {
    path: 'employees/:id',
    component: EmployeeDetailComponent
  }

];