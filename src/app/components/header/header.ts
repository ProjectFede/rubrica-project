import { Component, EventEmitter, Output, output } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  searchTerm: string = '';
  @Output() search = new EventEmitter<string>();
  @Output() refresh = new EventEmitter<void>();
  @Output() add = new EventEmitter<void>();

  onSearchEnter() {
    this.search.emit(this.searchTerm);
 }

  onSearchInput() {
    this.search.emit(this.searchTerm);
  }
  onSearchSubmit() {
    this.search.emit(this.searchTerm);
  }

  addContact() {
    this.add.emit();
  }
  
  refreshContacts() {
    this.refresh.emit();
  }
}