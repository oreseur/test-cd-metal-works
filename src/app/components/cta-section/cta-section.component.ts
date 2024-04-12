import {Component, AfterViewInit, ElementRef, ViewChild} from '@angular/core';
import { Navigation, Pagination } from 'swiper/modules';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'

import { register } from 'swiper/element/bundle';

@Component({
  selector: 'app-cta-section',
  templateUrl: './cta-section.component.html',
  styleUrls: ['./cta-section.component.scss']
})
export class CtaSectionComponent implements AfterViewInit {
  faArrowRight = faArrowRight;

  @ViewChild('swiperContainer') swiperContainerElement: ElementRef;
  @ViewChild('swiperElement') swiperElement: ElementRef;

  neighborsFeedback = [
    {
      quote: `I’m concerned about many unanswered questions around this project, including an unspecified construction timeline, increased traffic, and environmental impacts. I welcome a project that brings responsible growth and good jobs but not at the expense of our neighborhood.`,
      name: `Matt Scherffius`,
      occupation: `4-year resident of Beverly Fairfax`
    },
    {
      quote: `We have an overburdened infrastructure of roads, parking, and utilities. Local residents already suffer traffic gridlock and brownouts on a regular basis. Hackman’s current proposal for Television City would be the straw that breaks the camel’s back, and it would impact neighborhoods far beyond Beverly-Fairfax. Improving infrastructure must be integral to any future development plan.`,
      name: `Michelle Menna`,
      occupation: `Broker Associate & Realtor, Keller Williams Realty`
    },
    {
      quote: `Hackman is asking for nothing less than carte blanche to do as they please over a 20-year timeline without public input or review. What they have in mind promises irreversible damage to public health, quality of life, and the environment.`,
      name: `Greg Goldin`,
      occupation: `President, Miracle Mile Residential Association`
    },
    {
      quote: `I am concerned about the TVC 2050 project, with a massive increase in traffic and construction interruptions for YEARS and YEARS to come.  Reasonable renovation and construction are one thing — this is something else entirely.`,
      name: `Matt D.`,
      occupation: `Park La Brea Resident`
    }
  ];

  constructor() {}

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
      autoplay: false,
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
          slidesPerView: 2,
          spaceBetween: 25
        },
        // 2xl
        1536: {
          slidesPerView: 2,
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
