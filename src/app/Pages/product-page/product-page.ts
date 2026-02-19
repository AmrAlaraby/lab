import { Products as P } from './../../services/productsServices/products';
import { Component, OnInit } from '@angular/core';
import { Products } from '../products/products';
import { DatePipe } from '@angular/common';
import { DisplayCreditCardPipe } from '../../pipes/display-credit-card-pipe';
import { IProduct } from '../../Models/iproduct';
import { Store } from '../../Models/store';
import { ICategory } from '../../Models/icategory';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-page',
  imports: [Products, DatePipe, FormsModule],
  templateUrl: './product-page.html',
  styleUrl: './product-page.css',
})
export class ProductPage implements OnInit {
  selectedProduct: IProduct | null = null;
  store: Store;
  storeOwner: string = 'Amr Alaraby';
  Products!: IProduct[];
  categories!: ICategory[];
  date = new Date();

  searchTerm: string = '';
  text: string = '';
  selectedCategoryId: number | null = null;

  constructor(private _productsService: P) {
    this.store = new Store();
    this.store.name = 'My Store';
    this.store.branches = ['Tanta', 'Alex', 'Cairo'];
    this.store.logo = 'Images/logo.avif';
    // this.Products = this._productsService.getAllProducts();
    // this.categories = this._productsService.getAllCategories();
  }
  ngOnInit(): void {
    // this.Products = this._productsService.getAllProducts();
    // this.categories = this._productsService.getAllCategories();
  }

  search() {
    this.searchTerm = this.text.trim().toLowerCase();
  }

  // filterByCategory() {
  //   this.selectedCategoryId;
  // }
  //      search() {

  // this._productsService.filter(this.selectedCategoryId, this.searchTerm);

  // }

  //   filterByCategory() {

  //   this._productsService.filter(this.selectedCategoryId, this.searchTerm);

  // }
}
