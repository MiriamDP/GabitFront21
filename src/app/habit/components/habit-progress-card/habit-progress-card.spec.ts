import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HabitProgressCard } from './habit-progress-card';

describe('HabitProgressCard', () => {
  let component: HabitProgressCard;
  let fixture: ComponentFixture<HabitProgressCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HabitProgressCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HabitProgressCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
