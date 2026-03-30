import { Component, Input, output } from '@angular/core';

@Component({
  selector: 'app-modal-delete-confirmation',
  imports: [],
  templateUrl: './modal-delete-confirmation.html',
  styleUrl: './modal-delete-confirmation.css',
})
export class ModalDeleteConfirmation {
  @Input() title: string = '¿Estás seguro?';
  @Input() message: string = 'Esta acción no se puede deshacer.';
  @Input() confirmText: string = 'Eliminar';
  @Input() cancelText: string = 'Cancelar';

  close=output<boolean>();
  deleteItem=output<boolean>();

  closeModal(){
    this.close.emit(false);
  }

  delete(){
    this.deleteItem.emit(true);
  }

}
