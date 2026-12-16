import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParentsorientationsessionComponent } from './parentsorientationsession.component';

describe('ParentsorientationsessionComponent', () => {
  let component: ParentsorientationsessionComponent;
  let fixture: ComponentFixture<ParentsorientationsessionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ParentsorientationsessionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ParentsorientationsessionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
