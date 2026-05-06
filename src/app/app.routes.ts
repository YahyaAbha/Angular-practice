import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'about', loadComponent: () => import('./about/about').then((c) => c.About) },
  { path: 'contact', loadComponent: () => import('./contact/contact').then((c) => c.Contact) },
  { path: 'login', loadComponent: () => import('./login/login').then((c) => c.Login) },
  { path: '', loadComponent: () => import('./home/home').then((c) => c.Home) },
  { path: 'profile', loadComponent: () => import('./profile/profile').then((c) => c.Profile) },
  { path: 'user', loadComponent: () => import('./user/user').then((c) => c.User) },
  {
    path: 'user-list',
    loadComponent: () => import('./components/user-list/user-list').then((c) => c.UserList),
  },
  {
    path: 'user-details/:id',
    loadComponent: () =>
      import('./components/user-details/user-details').then((c) => c.UserDetails),
  },
  {
    path: 'edit-user/:id',
    loadComponent: () => import('./components/edit-user/edit-user').then((c) => c.EditUser),
  },
  {
    path: 'add-user',
    loadComponent: () => import('./components/add-users/add-users').then((c) => c.AddUsers),
  },
  {
    path: '**',
    loadComponent: () => import('./page-not-found/page-not-found').then((c) => c.PageNotFound),
  },
];
