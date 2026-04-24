import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  modifying = false;

  edit(): void {
    this.modifying = true;
  }

  delete(): void {
    console.log('Delete contact');
  }

  save(): void {
    this.modifying = false;
  }

  cancel(): void {
    this.modifying = false;
  }
}