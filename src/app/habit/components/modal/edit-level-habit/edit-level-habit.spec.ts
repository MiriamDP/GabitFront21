import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditLevelHabit } from './edit-level-habit';

describe('EditLevelHabit', () => {
  let component: EditLevelHabit;
  let fixture: ComponentFixture<EditLevelHabit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditLevelHabit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditLevelHabit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
