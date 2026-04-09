import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PublicMissionsLevel } from './public-missions-level';

describe('PublicMissionsLevel', () => {
  let component: PublicMissionsLevel;
  let fixture: ComponentFixture<PublicMissionsLevel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PublicMissionsLevel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PublicMissionsLevel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
