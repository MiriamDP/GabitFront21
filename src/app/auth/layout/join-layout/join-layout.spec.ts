import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JoinLayout } from './join-layout';

describe('JoinLayout', () => {
  let component: JoinLayout;
  let fixture: ComponentFixture<JoinLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JoinLayout]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JoinLayout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
