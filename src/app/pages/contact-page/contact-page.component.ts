import { Component } from '@angular/core';
import {HttpClient, HttpParams} from "@angular/common/http";
import {ToastrService} from "ngx-toastr";

declare var $: any;

@Component({
  selector: 'app-contact-page',
  templateUrl: './contact-page.component.html',
  styleUrls: ['./contact-page.component.scss']
})
export class ContactPageComponent {

  constructor(
      private httpClient: HttpClient,
      private toastr: ToastrService
  ) { }

  contactFormData: any = {
    name: null
  };

  async onSubmit(event: any) {
    event.preventDefault();

    const $form = $('#contact');
    const data = new HttpParams().set('form-name', 'contact')
        .append('name', $form.find('input[name="name"]').val())
        .append('email', $form.find('input[name="email"]').val())
        .append('subject', $form.find('input[name="subject"]').val())
        .append('message', $form.find('textarea[name="message"]').val());

    console.log('form submitting', data);

    this.httpClient.post('/', data, {
      observe: 'response',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Accept': 'text/html, application/xhtml+xml, */*'
      },
      responseType: 'text'
    }).toPromise().then(res => {
      console.log('submitted form', res);
      this.toastr.success('Thank you for contacting us!', 'Contact Us');
      $form[0].reset();
    }).catch(err => {
      console.error('error submitting form', err);
      this.toastr.warning('Unable to submit contact form, please try again later', 'Contact Us');
    });
  }
}
