import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErrorMessagePhoto } from './error-message-photo';

describe('ErrorMessagePhoto', () => {
  let component: ErrorMessagePhoto;
  let fixture: ComponentFixture<ErrorMessagePhoto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErrorMessagePhoto]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ErrorMessagePhoto);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
