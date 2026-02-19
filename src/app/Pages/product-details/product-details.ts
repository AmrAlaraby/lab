import { CurrencyPipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Products } from '../../services/productsServices/products';
import { IProduct } from '../../Models/iproduct';
import { IProductApi } from '../../Models/iproduct-api';
import { Product } from '../../Models/product2';

@Component({
  selector: 'app-product-details',
  imports: [CurrencyPipe],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit{

  id!:number;
  productsService = inject(Products);
  product! : IProductApi
  product2! : Product

  constructor(private _route : ActivatedRoute) {
    this.id = Number(this._route.snapshot.params['id']);
    // this.product = this.productsService.getProductById(this.id);
  }
  ngOnInit(): void {
    this.getProduct(this.id);
  }

  getProduct(id: number): void {
    // this.productsService.getProductById(id).subscribe({
    //   next: res => this.product = res,
    //   error: err => console.log(err),
    //   complete: () => console.log('Product fetched successfully')
    // })


    this.productsService.getProductByID2(id).subscribe({
      next :(res:Product)=>this.product2=res,
        error: (err)=>console.error(err) ,
        complete: ()=> console.log('done')

    })
  // buy(){
  //   if(this.product){
  //     this.productsService.buy(this.product.ID);
  //   }
  // }



  }
}
