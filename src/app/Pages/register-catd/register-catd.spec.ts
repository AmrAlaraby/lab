import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterCatd } from './register-catd';

describe('RegisterCatd', () => {
  let component: RegisterCatd;
  let fixture: ComponentFixture<RegisterCatd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterCatd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegisterCatd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
