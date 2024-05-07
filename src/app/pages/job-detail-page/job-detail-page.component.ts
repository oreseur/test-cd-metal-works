import {AfterViewInit, Component, ElementRef, ViewChild} from '@angular/core';
import { Navigation, Pagination } from 'swiper/modules';

import { register } from 'swiper/element/bundle';


@Component({
  selector: 'app-services-page',
  templateUrl: './job-detail-page.component.html',
  styleUrls: ['./job-detail-page.component.scss']
})
export class JobDetailPageComponent implements AfterViewInit {
  @ViewChild('swiperContainer') swiperContainerElement: ElementRef;
  @ViewChild('swiperElement') swiperElement: ElementRef;

  ngAfterViewInit(): void {
    let swiper: any, progress;
    const spaceBetween = 10;
    const navigation = {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev'
    };

    // Event handlers
    const onProgress = (e: any) => {
      [swiper, progress] = e.detail;
      console.log(progress);
    };
    const onSlideChange = () => {
      console.log('slide changed');
    };

    // register Swiper custom elements
    register();

    // swiper element
    const swiperEl = document.querySelector('swiper-container');

    // swiper parameters
    const swiperParams = {
      'slides-per-view': 1,
      'space-between': 30,
      autoplay: true,
      'free-mode': false,
      loop: true,
      modules: [Navigation, Pagination],
      'grab-cursor': true,
      // pagination: {
      //   el: '.swiper-pagination',
      //   clickable: true
      // },
      'slide-change': onSlideChange,
      progress: onProgress,
      breakpoints: {
        // sm
        640: {
          slidesPerView: 1,
          spaceBetween: 20
        },
        // md
        768: {
          slidesPerView: 1,
          spaceBetween: 25
        },
        // lg
        1170: {
          slidesPerView: 1,
          spaceBetween: 25
        },
        // xl
        1280: {
          slidesPerView: 1,
          spaceBetween: 25
        },
        // 2xl
        1536: {
          slidesPerView: 1,
          spaceBetween: 25
        }
      }
    };

    // assign all parameters to Swiper element
    Object.assign(swiperEl as any, swiperParams);

    // and now initialize it
    (swiperEl as any).initialize();
  }

  slidePrev() {
    console.log('prev');
    this.swiperContainerElement.nativeElement.swiper.slidePrev();
  };

  slideNext() {
    console.log('next');
    this.swiperContainerElement.nativeElement.swiper.slideNext();
  };
}