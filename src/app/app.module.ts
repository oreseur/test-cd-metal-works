import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomePageComponent } from './pages/home-page/home-page.component';
import { HeaderComponent } from './components/header/header.component';
import { CtaSectionComponent } from './components/cta-section/cta-section.component';
import { FooterComponent } from './components/footer/footer.component';
import {NgOptimizedImage} from "@angular/common";
import {ContactPageComponent} from "./pages/contact-page/contact-page.component";
import {BannerComponent} from "./components/banner/banner.component";
import {GalleryPageComponent} from "./pages/gallery-page/gallery-page.component";
import {FormsModule} from "@angular/forms";
import {HttpClientModule} from "@angular/common/http";
import {ToastrModule} from "ngx-toastr";
import {BrowserAnimationsModule} from "@angular/platform-browser/animations";
import {ServicesPageComponent} from "./pages/services-page/services-page.component";
import {AboutPageComponent} from "./pages/about-page/about-page.component";
import {ModalComponent} from "./components/modal/modal.component";
import {DialogModule} from "primeng/dialog";
import {JobDetailPageComponent} from "./pages/job-detail-page/job-detail-page.component";
import { TinymceModule } from './components/tinymce/tinymce.module';

@NgModule({
    declarations: [
        AppComponent,
        HomePageComponent,
        HeaderComponent,
        CtaSectionComponent,
        FooterComponent,
        ContactPageComponent,
        BannerComponent,
        GalleryPageComponent,
        ServicesPageComponent,
        AboutPageComponent,
        JobDetailPageComponent,
        ModalComponent
    ],
    imports: [
        BrowserModule,
        AppRoutingModule,
        NgOptimizedImage,
        FontAwesomeModule,
        FormsModule,
        HttpClientModule,
        ToastrModule.forRoot({
            timeOut: 5000,
            newestOnTop: false,
            onActivateTick: true,
            maxOpened: 2,
            // toastClass: "toastrStyling"
        }),
        BrowserAnimationsModule,
        DialogModule,
        TinymceModule
    ],
  providers: [
    {
      provide: 'TINYMCE_BASE_URL',
      useValue: '/tinymce/'
    },
    {
      provide: 'TINYMCE_SUFFIX', 
      useValue: '.min'
    }
  ],
  bootstrap: [AppComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppModule { }
