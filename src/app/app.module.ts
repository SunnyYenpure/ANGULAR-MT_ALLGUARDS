import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { NavbarComponent } from './shared/component/navbar/navbar.component';
import { UsersComponent } from './shared/component/users/users.component';
import { FairsComponent } from './shared/component/fairs/fairs.component';
import { ProductsComponent } from './shared/component/products/products.component';
import { Approutingmodule } from './app-routing.modules';
import { DashboardComponent } from './shared/component/dashboard/dashboard.component';
import { ProductFormComponent } from './shared/component/products/product-form/product-form.component';
import { ProductComponent } from './shared/component/products/product/product.component';
import { RouterLinkWithHref, RouterLinkActive, RouterModule } from "@angular/router";
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatButtonModule} from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import {MatIconModule} from '@angular/material/icon';
import {MatDialogModule} from '@angular/material/dialog';
import { GetConfirmComponent } from './shared/component/get-confirm/get-confirm.component';
import { UserComponent } from './shared/component/users/user/user.component';
import { UserFormComponent } from './shared/component/users/user-form/user-form.component';
import { AuthComponent } from './shared/component/auth/auth.component';
import {HttpClientModule} from '@angular/common/http';
import { FairsCardComponent } from './shared/component/fairs/fairs-card/fairs-card.component';
import { FairsDetailsComponent } from './shared/component/fairs/fairs-details/fairs-details.component';
import {MatSnackBarModule} from '@angular/material/snack-bar';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    UsersComponent,
    FairsComponent,
    ProductsComponent,
    DashboardComponent,
    ProductFormComponent,
    ProductComponent,
    GetConfirmComponent,
    UserComponent,
    UserFormComponent,
    AuthComponent,
    FairsCardComponent,
    FairsDetailsComponent
  ],
  imports: [
    BrowserModule,
    Approutingmodule,
    RouterLinkWithHref,
    RouterLinkActive,
    RouterModule,
    BrowserAnimationsModule,
    MatButtonModule,
    FormsModule,
    MatIconModule,
    MatDialogModule,
    HttpClientModule,
    MatSnackBarModule
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
