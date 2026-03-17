import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComunityHabitCard } from './comunity-habit-card';

describe('ComunityHabitCard', () => {
  let component: ComunityHabitCard;
  let fixture: ComponentFixture<ComunityHabitCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComunityHabitCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComunityHabitCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
