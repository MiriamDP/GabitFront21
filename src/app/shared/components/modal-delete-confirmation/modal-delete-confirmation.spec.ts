import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalDeleteConfirmation } from './modal-delete-confirmation';

describe('ModalDeleteConfirmation', () => {
  let component: ModalDeleteConfirmation;
  let fixture: ComponentFixture<ModalDeleteConfirmation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalDeleteConfirmation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalDeleteConfirmation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
