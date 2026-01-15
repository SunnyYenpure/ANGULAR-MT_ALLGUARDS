import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Iproducts } from 'src/app/shared/models/products';
import { ProductsService } from 'src/app/shared/services/products.service';
import { GetConfirmComponent } from '../../get-confirm/get-confirm.component';
import { SnackbarService } from 'src/app/shared/services/snackbar.service';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss'],
})
export class ProductComponent implements OnInit {
  productobj!: Iproducts;
  productid!: string;

  constructor(
    private _activatedroutes: ActivatedRoute,
    private _productservice: ProductsService,
    private _matdailog: MatDialog,
    private _router: Router,
    private _snackbarservcie: SnackbarService
  ) {}

  ngOnInit(): void {
    this.singlegetproduct();
  }

  singlegetproduct() {
    this._activatedroutes.paramMap.subscribe((params) => {
      console.log(params);
      this.productid = params.get('productid')!;
      if (this.productid) {
        this._productservice.fetchproducts(this.productid).subscribe({
          next: (data) => {
            console.log(data);
            this.productobj = data;
          },
          error: (err) => {
            console.log(err);
          },
        });
      }
    });
  }

  onremove() {
    let matconfig = new MatDialogConfig();

    matconfig.data = `Are you sure you want to remove this product..!!`;
    matconfig.disableClose = true;
    matconfig.width = '450px';

    let matdailogref = this._matdailog.open(GetConfirmComponent, matconfig);

    matdailogref.afterClosed().subscribe({
      next: (data) => {
        console.log(data);
        this._productservice.removeproduct(this.productobj.id);
        this._snackbarservcie.opensnackbar(
          `The prodict with name ${this.productobj.name} is removed Succesfully..!!`
        );
        this._router.navigate(['products']);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
