import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HabitDescription } from './habit-description';

describe('HabitDescription', () => {
  let component: HabitDescription;
  let fixture: ComponentFixture<HabitDescription>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HabitDescription]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HabitDescription);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
