import { Product } from './../../Models/product2';
import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { Store } from '../../Models/store';
import { IProduct } from '../../Models/iproduct';
import { ICategory } from '../../Models/icategory';
import { FormsModule } from '@angular/forms';
import { ProductCard } from '../../directives/product-card';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { DisplayCreditCardPipe } from '../../pipes/display-credit-card-pipe';
import { HoverCard } from '../../directives/hover-card';
import { Products as p } from '../../services/productsServices/products';
import { RouterLink } from '@angular/router';
import { IProductApi } from '../../Models/iproduct-api';
import { TruncatePipe } from '../../pipes/truncate-pipe';
import { ProductsResponse } from '../../Models/products-response';

@Component({
  selector: 'app-products',
  imports: [FormsModule, ProductCard, CurrencyPipe, HoverCard, RouterLink,TruncatePipe],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit{
  creditCard: number = 1234567890123456;
  selectedProduct: IProduct | null = null;
  isShowingDetails: boolean = false;
  // date = new Date();
  // store : Store;
  // storeOwner : string = 'Amr Alaraby';
  // ProductList : IProduct[] = [
  //   {ID:1, Name:'Olive T-Shirt', Quantity:0, Price:100, Img:'Images/prod1.jpg', CateogryID:1},
  //   {ID:2, Name:'Orange T-Shirt', Quantity:4, Price:150, Img:'Images/prod2.jpg', CateogryID:2},
  //   {ID:3, Name:'Cherry T-Shirt', Quantity:8, Price:125, Img:'Images/prod3.jpg', CateogryID:1},
  //   {ID:4, Name:'Eggplant T-Shirt', Quantity:1, Price:175, Img:'Images/prod4.jpg', CateogryID:2},
  // ];
  // categories :ICategory[] = [
  //   {ID:1, Name:'winter'},
  //   {ID:2, Name:'summer'},
  // ];
  Products!: IProductApi[];
  // categories!: ICategory[];
  Products2!:ProductsResponse

  @Input() searchTerm: string = '';
  @Input() selectedCategoryId: number | null = null;

  constructor(private _productsService: p) {}
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['searchTerm'] || changes['selectedCategoryId']) {
      this.applyFilters();
    }
  }
  ngOnInit(): void {
    this.getAllProducts()
    // this.categories = this._productsService.getAllCategories();
    // this.applyFilters();
  }

  getAllProducts(): void {
    this._productsService.getAllProducts().subscribe({
      next: res=> this.Products = res,
      error: err => console.log(err),
      complete: () => console.log('Products fetched successfully')
    })

    this._productsService.getAllProducts2().subscribe(
      {
        next: (res:ProductsResponse)=> this.Products2=res ,
        error: (err)=>console.error(err) ,
        complete: ()=> console.log('done')
    })



  }


  // getCategoryNameById(id: number): string {
  //   return this._productsService.getCategoryNameById(id);
  // }
  // buy(id: number) {
  //   this._productsService.buy(id);
  // }
  // showDetailsInAlert(id:number){
  //   let product = this.Products.find(p => p.ID === id);
  //   if(product){
  //     // alert(`Name: ${product.Name}\nPrice: ${product.Price}\nQuantity: ${product.Quantity}`);
  //     this.selectedProduct = product;
  //     this.isShowingDetails = true;
  //   }
  // }

  //   search() {

  // this._productsService.filter(this.selectedCategoryId, this.searchTerm);

  // }

  //   filterByCategory() {

  //   this._productsService.filter(this.selectedCategoryId, this.searchTerm);

  // }
  applyFilters() {
    // this._productsService.getAllProducts(this.searchTerm).subscribe({
    //   next: res=> {this.Products = res 
    //     console.log(res);
        
    //   },
    //   error: err => console.log(err),
    //   complete: () => console.log('Products fetched successfully')
    // })

        this._productsService.getAllProducts2(this.searchTerm).subscribe(
      {
        next: (res:ProductsResponse)=> this.Products2=res ,
        error: (err)=>console.error(err) ,
        complete: ()=> console.log('done')
    })

  }



  // closeDetails(){
  // this.selectedProduct = null;
  // this.isShowingDetails = false;
  // }
}
