import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HabitDetailPage } from './habit-detail-page';

describe('HabitDetailPage', () => {
  let component: HabitDetailPage;
  let fixture: ComponentFixture<HabitDetailPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HabitDetailPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HabitDetailPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
