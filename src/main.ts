import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';

// Configure TinyMCE to use local installation
declare global {
  interface Window {
    tinymce: any;
  }
}

// Configure TinyMCE after it's loaded from the script tag
if (typeof window !== 'undefined' && window.tinymce) {
  window.tinymce.baseURL = '/tinymce/';
  window.tinymce.suffix = '.min';
}

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));
