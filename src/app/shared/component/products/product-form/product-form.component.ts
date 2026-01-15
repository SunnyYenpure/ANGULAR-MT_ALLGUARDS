import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Iproducts } from 'src/app/shared/models/products';
import { ProductsService } from 'src/app/shared/services/products.service';
import { SnackbarService } from 'src/app/shared/services/snackbar.service';
import { UuidService } from 'src/app/shared/services/uuid.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss'],
})
export class ProductFormComponent implements OnInit {
  isineditmode: boolean = false;
  @ViewChild('productForm') productForm!: NgForm;
  productobj!: Iproducts;
  productid!: string;
  constructor(
    private _uuidservice: UuidService,
    private _productservice: ProductsService,
    private _router: Router,
    private _activatetedroute: ActivatedRoute,
    private _snackbarservice: SnackbarService
  ) {}

  ngOnInit(): void {
    this.patchdata();
  }

  patchdata() {
    this._activatetedroute.paramMap.subscribe((params) => {
      console.log(params);
      let id = params.get('productid');
      console.log(id);
      if (id) {
        this._productservice.fetchproducts(id).subscribe({
          next: (data) => {
            console.log(data);
            this.productobj = data;
            this.isineditmode = true;
            setTimeout(() => {
              this.productForm.form.patchValue(data);
            }, 0);
          },
          error: (err) => {
            console.log(err);
          },
        });
      }
    });
  }

  onproductadd() {
    if (this.productForm.valid) {
      let obj = { ...this.productForm.value, id: this._uuidservice.uuid() };
      console.log(obj);
      this._productservice.createproduct(obj).subscribe({
        next: (data) => {
          console.log(data);
          this._router.navigate(['products']);
          this._snackbarservice.opensnackbar(
            `The Product with name ${data.name}Added Succesfullyy..!!`
          );
        },
        error: (err) => {
          console.log(err);
        },
      });
    }
  }

  onproductupdate() {
    let updateted_obj = { ...this.productForm.value, id: this.productobj.id };
    console.log(updateted_obj);
    this._productservice.updateproduct(updateted_obj).subscribe({
      next: (data) => {
        console.log(data);
        
        this._snackbarservice.opensnackbar(
          `The product updated Succesfully..!!`
        );
        this._router.navigate(['products']);
      },
    });
 
  }
  candeactivate() {
    if (this.productForm.dirty && this.isineditmode) {
      let getconfirm = confirm('Are you sure you want to disacrd changes..!!');
      return getconfirm;
    }
    return true;
  }
}



