import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UsersComponent } from './shared/component/users/users.component';
import { ProductsComponent } from './shared/component/products/products.component';
import { FairsComponent } from './shared/component/fairs/fairs.component';
import { DashboardComponent } from './shared/component/dashboard/dashboard.component';
import { ProductFormComponent } from './shared/component/products/product-form/product-form.component';
import { ProductComponent } from './shared/component/products/product/product.component';
import { UserFormComponent } from './shared/component/users/user-form/user-form.component';
import { UserComponent } from './shared/component/users/user/user.component';
import { AuthComponent } from './shared/component/auth/auth.component';
import { AuthGuardGuard } from './shared/services/auth-guard.guard';
import { CandeactivateGuard } from './shared/services/candeactivate.guard';
import { FairsDetailsComponent } from './shared/component/fairs/fairs-details/fairs-details.component';

const approutes: Routes = [
  {
    path: '',
    component: AuthComponent,
  },

  {
    path: 'home',
    component: DashboardComponent,
  },
  {
    path: 'users',
    component: UsersComponent,
    canActivate: [AuthGuardGuard],

  },
  {
    path:'users/adduser',
    component:UserFormComponent
  },
  {
    path:'users/:userid',
    component:UserComponent,
    
  },

   {
    path:'users/:userid/edit',
    component:UserFormComponent,
    canDeactivate: [CandeactivateGuard],
  },
  {
    path: 'products',
    component: ProductsComponent,
    canActivate: [AuthGuardGuard],
    children: [
      {
        path: 'addproducts',
        component: ProductFormComponent,
      },
      {
        path: ':productid',
        component: ProductComponent,
      },
      {
        path: ':productid/edit',
        component: ProductFormComponent,
        canDeactivate: [CandeactivateGuard],
      },
    ],
  },
  {
    path: 'fairs',
    component: FairsComponent,
    children: [
      {
        path: ':fairsid',
        component: FairsDetailsComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(approutes)],
  exports: [],
})
export class Approutingmodule {}
