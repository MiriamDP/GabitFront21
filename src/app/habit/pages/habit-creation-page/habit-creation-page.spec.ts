import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HabitCreationPage } from './habit-creation-page';

describe('HabitCreationPage', () => {
  let component: HabitCreationPage;
  let fixture: ComponentFixture<HabitCreationPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HabitCreationPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HabitCreationPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
