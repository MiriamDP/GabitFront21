import { Component, Input, output } from '@angular/core';

@Component({
  selector: 'app-modal-delete-confirmation',
  imports: [],
  templateUrl: './modal-delete-confirmation.html',
  styleUrls: ['./modal-delete-confirmation.css','../../../shared/styles/accesibility.css'],
})
export class ModalDeleteConfirmation {
  @Input() title: string = '¿Estás seguro?';
  @Input() message: string = 'Esta acción no se puede deshacer.';
  @Input() confirmText: string = 'Eliminar';
  @Input() cancelText: string = 'Cancelar';
  @Input() id?:number;

  close=output<boolean>();
  deleteItem=output<boolean|number>();

  closeModal(){
    this.close.emit(false);
  }

  delete(){
    if(this.id){
      this.deleteItem.emit(this.id);
    }
    this.deleteItem.emit(true);
  }

}
