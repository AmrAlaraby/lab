import { Product } from './../../Models/product2';
import { Injectable } from '@angular/core';
import { IProduct } from '../../Models/iproduct';
import { ICategory } from '../../Models/icategory';
import {} from '../../services/productsServices/products';
import { HttpClient } from '@angular/common/http';
import { API_URLS } from '../../constants/api_urls';
import { IProductApi } from '../../Models/iproduct-api';
import { Observable } from 'rxjs';
import { ProductsResponse } from '../../Models/products-response';
import { API_URLS2 } from '../../constants/api2_urls';

@Injectable({
  providedIn: 'root',
})
export class Products {
constructor(private _http : HttpClient) {}

  // ProductList : IProduct[] = [
  //     {ID:1, Name:'Olive T-Shirt', Quantity:0, Price:100, Img:'Images/prod1.jpg', CateogryID:1},
  //     {ID:2, Name:'Orange T-Shirt', Quantity:4, Price:150, Img:'Images/prod2.jpg', CateogryID:2},
  //     {ID:3, Name:'Cherry T-Shirt', Quantity:8, Price:125, Img:'Images/prod3.jpg', CateogryID:1},
  //     {ID:4, Name:'Eggplant T-Shirt', Quantity:1, Price:175, Img:'Images/prod4.jpg', CateogryID:2},
  //   ];
  //   categories :ICategory[] = [
  //     {ID:1, Name:'winter'},
  //     {ID:2, Name:'summer'},
  //   ];
  //   Products : IProduct[] = [...this.ProductList];

    getAllProducts(_saerch?:string): Observable<IProductApi[]> {
      // return this.Products;
      return _saerch?this._http.get<IProductApi[]>(API_URLS.products+`/search?q=${_saerch}`) :  this._http.get<IProductApi[]>(API_URLS.products)
    }



    
    // getAllCategories(): ICategory[] {
    //   return this.categories;
    // }
    getProductById(id: number): Observable<IProductApi> {
      // return this.Products.find(p => p.ID === id) ?? null;
      return this._http.get<IProductApi>(API_URLS.singleProduct + `/${id}`)
    }




  //  getCategoryNameById(id: number): string {
  // return this.categories.find(c => c.ID === id)?.Name || '';
  // }
  // buy(id:number){
  //   let product = this.ProductList.find(p => p.ID === id);
  //   if(product && product.Quantity > 0){
  //     product.Quantity--;
  //   }
  // }
 

  // filter(selectedCategoryId: number | null, searchTerm: string) {

  // let data = [...this.ProductList];

  // if (selectedCategoryId != null) {
  //   data = data.filter(p =>
  //     p.CateogryID == selectedCategoryId
  //   );
  // }

//   if (searchTerm) {
//     data = data.filter(p =>
//       p.Name.toLowerCase().includes(searchTerm.toLowerCase())
//     );
//   }

//   this.Products = data;
// }



    getAllProducts2(searchterm?:string):Observable<ProductsResponse>{
    //   if(!searchterm){
    //  return this._http.get<ProductsResponse>(API_URLS2.AllProducts)}
    //  else {
    //   return this._http.get<ProductsResponse>(API_URLS2.searchProducts+searchterm)
    //  }

     return searchterm? this._http.get<ProductsResponse>(API_URLS2.searchProducts+searchterm) : this._http.get<ProductsResponse>(API_URLS2.AllProducts)
    }

    getProductByID2(id:number):Observable<Product>{
     return this._http.get<Product>(API_URLS2.singleProduct+`/${id}`)//
    }
}
