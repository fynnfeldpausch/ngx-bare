import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgxBare } from './ngx-bare';

describe('NgxBare', () => {
  let component: NgxBare;
  let fixture: ComponentFixture<NgxBare>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgxBare]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgxBare);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
