import { Component, output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  imports: [ReactiveFormsModule],
  templateUrl: './search-bar.html',
  styleUrls: ['./search-bar.css','../../../shared/styles/accesibility.css'],
})
export class SearchBar {
  searchFilter=output<string>();
  searchControl=new FormControl('');

  onEnter(){
    console.log('Emitir: ',this.searchControl.value);
    this.searchFilter.emit(this.searchControl.value ?? '');
  }
}
