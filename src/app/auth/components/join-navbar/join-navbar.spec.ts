import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JoinNavbar } from './join-navbar';

describe('JoinNavbar', () => {
  let component: JoinNavbar;
  let fixture: ComponentFixture<JoinNavbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JoinNavbar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JoinNavbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
