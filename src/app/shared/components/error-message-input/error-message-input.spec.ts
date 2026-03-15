import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErrorMessageInput } from './error-message-input';

describe('ErrorMessageInput', () => {
  let component: ErrorMessageInput;
  let fixture: ComponentFixture<ErrorMessageInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErrorMessageInput]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ErrorMessageInput);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
