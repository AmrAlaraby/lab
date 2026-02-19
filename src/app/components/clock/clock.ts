import { DatePipe } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-clock',
  imports: [DatePipe],
  templateUrl: './clock.html',
  styleUrl: './clock.css',
})
export class Clock implements OnInit, OnDestroy {

  time: Date = new Date();
  timer: any;

  constructor() {
  }
  ngOnDestroy(): void {
    clearInterval(this.timer);
  }
  ngOnInit(): void {
    this.timer = setInterval(() => {
      this.time = new Date();
      console.log("hello");
      
    }, 1000);
  }
}
