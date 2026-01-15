import { Component, OnInit } from '@angular/core';
import { Iproducts } from '../../models/products';
import { ProductComponent } from './product/product.component';
import { ProductsService } from '../../services/products.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss'],
})
export class ProductsComponent implements OnInit {
  productarr: Array<Iproducts> = [];
  constructor(
    private _productservice: ProductsService,
    private _router: Router
  ) {}

  ngOnInit(): void {
    this._productservice.fetchallproducts().subscribe({
      next: (data) => {
        console.log(data);
        this.productarr = data;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  gotoproduct(product: Iproducts) {
    this._router.navigate(['products', product.id]);
  }
}
