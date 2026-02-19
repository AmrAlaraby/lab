import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-register-catd',
  imports: [],
  templateUrl: './register-catd.html',
  styleUrl: './register-catd.css',
})
export class RegisterCatd {
  @Input() userData: any;
@Output() close = new EventEmitter<void>();
}
