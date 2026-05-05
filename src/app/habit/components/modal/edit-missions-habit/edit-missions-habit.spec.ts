import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditMissionsHabit } from './edit-missions-habit';

describe('EditMissionsHabit', () => {
  let component: EditMissionsHabit;
  let fixture: ComponentFixture<EditMissionsHabit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditMissionsHabit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditMissionsHabit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
