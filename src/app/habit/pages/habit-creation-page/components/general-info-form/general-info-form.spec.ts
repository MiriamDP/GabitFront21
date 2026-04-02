import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeneralInfoForm } from './general-info-form';

describe('GeneralInfoForm', () => {
  let component: GeneralInfoForm;
  let fixture: ComponentFixture<GeneralInfoForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GeneralInfoForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GeneralInfoForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
