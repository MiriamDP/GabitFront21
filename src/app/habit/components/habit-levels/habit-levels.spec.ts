import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HabitLevels } from './habit-levels';

describe('HabitLevels', () => {
  let component: HabitLevels;
  let fixture: ComponentFixture<HabitLevels>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HabitLevels]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HabitLevels);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
