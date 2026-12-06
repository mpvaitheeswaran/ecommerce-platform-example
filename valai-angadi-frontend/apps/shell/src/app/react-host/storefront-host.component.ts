import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-storefront-host',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<valai-storefront></valai-storefront>`,
})
export class StorefrontHost implements OnInit {
  async ngOnInit() {
    if (!customElements.get('valai-storefront')) {
      await import(/* @vite-ignore */ 'http://localhost:4201/valai-storefront.js' as string);
    }
  }
}