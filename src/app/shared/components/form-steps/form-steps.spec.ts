import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormSteps } from './form-steps';

describe('FormSteps', () => {
  let component: FormSteps;
  let fixture: ComponentFixture<FormSteps>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormSteps]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormSteps);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
