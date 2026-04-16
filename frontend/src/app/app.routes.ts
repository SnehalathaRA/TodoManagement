import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { SignupComponent } from './auth/signup/signup';
import { AuthService } from './auth/services/auth';
import { UsersComponent } from './users/users';
import { TodosComponent } from './todos/todos';


export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'signup', component: SignupComponent },
  { path: 'users', component: UsersComponent },
  { path: 'todos', component: TodosComponent }
];