import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllLevelsPublic } from './all-levels-public';

describe('AllLevelsPublic', () => {
  let component: AllLevelsPublic;
  let fixture: ComponentFixture<AllLevelsPublic>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllLevelsPublic]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllLevelsPublic);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
