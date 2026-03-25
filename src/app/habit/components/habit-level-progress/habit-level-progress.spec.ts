import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HabitLevelProgress } from './habit-level-progress';

describe('HabitLevelProgress', () => {
  let component: HabitLevelProgress;
  let fixture: ComponentFixture<HabitLevelProgress>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HabitLevelProgress]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HabitLevelProgress);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
