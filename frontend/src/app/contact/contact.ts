
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {

  customer = {
    name: '',
    email: '',
    mobile: '',
    subject: '',
    message: ''
  };

  submitMessage = '';

  sendMessage(): void {
    console.log('Customer Enquiry:', this.customer);

    this.submitMessage =
      'Thank you! Your enquiry has been submitted successfully.';

    this.customer = {
      name: '',
      email: '',
      mobile: '',
      subject: '',
      message: ''
    };
  }
}
