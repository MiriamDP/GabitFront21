import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LevelUpModal } from './level-up-modal';

describe('LevelUpModal', () => {
  let component: LevelUpModal;
  let fixture: ComponentFixture<LevelUpModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LevelUpModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LevelUpModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
