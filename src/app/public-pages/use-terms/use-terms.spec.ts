import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UseTerms } from './use-terms';

describe('UseTerms', () => {
  let component: UseTerms;
  let fixture: ComponentFixture<UseTerms>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UseTerms]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UseTerms);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
