import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {HomePageComponent} from "./pages/home-page/home-page.component";
import {ContactPageComponent} from "./pages/contact-page/contact-page.component";
import {GalleryPageComponent} from "./pages/gallery-page/gallery-page.component";
import {ServicesPageComponent} from "./pages/services-page/services-page.component";
import {JobDetailPageComponent} from "./pages/job-detail-page/job-detail-page.component";
import {AboutPageComponent} from "./pages/about-page/about-page.component";

const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'contact', component: ContactPageComponent },
  { path: 'gallery', component: GalleryPageComponent },
  { path: 'gallery/job/:jobName', component: JobDetailPageComponent },
  { path: 'services', component: ServicesPageComponent },
  { path: 'about', component: AboutPageComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
