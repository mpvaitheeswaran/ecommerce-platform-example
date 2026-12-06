import { createRoot, type Root } from 'react-dom/client';
import { StrictMode } from 'react';
import App from './App';

class ValaiStorefront extends HTMLElement {
  private root?: Root;
  connectedCallback() {
    const mount = document.createElement('div');
    this.appendChild(mount);
    this.root = createRoot(mount);
    this.root.render(<StrictMode><App /></StrictMode>);
  }
  disconnectedCallback() { this.root?.unmount(); }   // important: cleanup like @PreDestroy
}
if (!customElements.get('valai-storefront')) customElements.define('valai-storefront', ValaiStorefront);