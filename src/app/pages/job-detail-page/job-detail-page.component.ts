import {AfterViewInit, Component, ElementRef, ViewChild} from '@angular/core';
import { Navigation, Pagination } from 'swiper/modules';
import { register } from 'swiper/element/bundle';
import { Carousel, initTWE } from 'tw-elements';

@Component({
  selector: 'app-services-page',
  templateUrl: './job-detail-page.component.html',
  styleUrls: ['./job-detail-page.component.scss']
})
export class JobDetailPageComponent implements AfterViewInit {
  @ViewChild('carousel') carouselElement: ElementRef;

  ngAfterViewInit(): void {
    // Initialize tw-elements Carousel
    initTWE({ Carousel: Carousel });
  }
}
