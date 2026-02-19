import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IProduct } from '../../Models/iproduct';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-product-detail-component',
  imports: [CurrencyPipe],
  templateUrl: './product-detail-component.html',
  styleUrl: './product-detail-component.css',
})
export class ProductDetailComponent {
  constructor() {}
  
  @Input() product! :IProduct| null;
  @Output() close = new EventEmitter<void>();
  @Output() buyItem = new EventEmitter<number>();

  closeDetails(){
    this.close.emit();
  }
  buy(){
    this.buyItem.emit(this.product?.ID);
  }
}
