import { NgModule } from '@angular/core';
import { EditorModule } from '@tinymce/tinymce-angular';
import { TinymceComponent } from './tinymce.component';
// import { MediaLibraryModule } from '../media-library/media-library.module';
// import { MediaLibraryAssetEditorModule } from '../media-library-asset-editor/media-library-asset-editor.module';
import { FormsModule } from '@angular/forms';
import { ModalModule } from '../modal/modal.module';

@NgModule({
  imports: [EditorModule, FormsModule, ModalModule],
  declarations: [TinymceComponent],
  exports: [TinymceComponent],
  providers: [
    { provide: 'TINYMCE_BASE_URL', useValue: '/tinymce/tinymce.min.js' }
  ]
})
export class TinymceModule {}
