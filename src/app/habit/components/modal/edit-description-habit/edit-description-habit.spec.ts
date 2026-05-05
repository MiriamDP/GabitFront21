import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditDescriptionHabit } from './edit-description-habit';

describe('EditDescriptionHabit', () => {
  let component: EditDescriptionHabit;
  let fixture: ComponentFixture<EditDescriptionHabit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditDescriptionHabit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditDescriptionHabit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
