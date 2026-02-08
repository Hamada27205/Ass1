import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Eda } from './eda';

describe('Eda', () => {
  let component: Eda;
  let fixture: ComponentFixture<Eda>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Eda]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Eda);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
