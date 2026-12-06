import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-account-host',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<valai-account></valai-account>`,
})
export class AccountHost implements OnInit {
  async ngOnInit() {
    if (!customElements.get('valai-account')) {
      await import(/* @vite-ignore */ 'http://localhost:4202/valai-account.js' as string);
    }
  }
}