import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MessageResult } from './message-result';

describe('MessageResult', () => {
  let component: MessageResult;
  let fixture: ComponentFixture<MessageResult>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MessageResult]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MessageResult);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
