import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LevelsForm } from './levels-form';

describe('LevelsForm', () => {
  let component: LevelsForm;
  let fixture: ComponentFixture<LevelsForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LevelsForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LevelsForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
