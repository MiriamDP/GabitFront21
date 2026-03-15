import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HabitLayout } from './habit-layout';

describe('HabitLayout', () => {
  let component: HabitLayout;
  let fixture: ComponentFixture<HabitLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HabitLayout]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HabitLayout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
