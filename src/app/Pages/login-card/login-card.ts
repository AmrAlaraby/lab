import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-login-card',
  imports: [],
  templateUrl: './login-card.html',
  styleUrl: './login-card.css',
})
export class LoginCard {
  @Input() userData: any;
@Output() close = new EventEmitter<void>();
}
