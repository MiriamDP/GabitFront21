import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MissionsForm } from './missions-form';

describe('MissionsForm', () => {
  let component: MissionsForm;
  let fixture: ComponentFixture<MissionsForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MissionsForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MissionsForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
