import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HabitLibraryCard } from './habit-library-card';

describe('HabitLibraryCard', () => {
  let component: HabitLibraryCard;
  let fixture: ComponentFixture<HabitLibraryCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HabitLibraryCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HabitLibraryCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
