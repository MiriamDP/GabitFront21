import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateHabitButton } from './create-habit-button';

describe('CreateHabitButton', () => {
  let component: CreateHabitButton;
  let fixture: ComponentFixture<CreateHabitButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateHabitButton]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateHabitButton);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
