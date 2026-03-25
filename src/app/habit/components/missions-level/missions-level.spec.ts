import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MissionsLevel } from './missions-level';

describe('MissionsLevel', () => {
  let component: MissionsLevel;
  let fixture: ComponentFixture<MissionsLevel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MissionsLevel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MissionsLevel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
