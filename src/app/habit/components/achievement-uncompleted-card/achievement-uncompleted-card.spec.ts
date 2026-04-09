import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AchievementUncompletedCard } from './achievement-uncompleted-card';

describe('AchievementUncompletedCard', () => {
  let component: AchievementUncompletedCard;
  let fixture: ComponentFixture<AchievementUncompletedCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AchievementUncompletedCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AchievementUncompletedCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
