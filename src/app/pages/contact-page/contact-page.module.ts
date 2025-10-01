import { CommonModule } from '@angular/common';
import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { TinymceModule} from "../../components/tinymce/tinymce.module";
import {ContactPageComponent} from "./contact-page.component";
// import { MediaLibraryModule } from '../../../../components/media-library/media-library.module';

@NgModule({
    declarations: [ContactPageComponent],
    imports: [
        CommonModule,
        TinymceModule,
    ],
    providers: [],
    schemas: [NO_ERRORS_SCHEMA]
})
export class ContentEditModule {}
