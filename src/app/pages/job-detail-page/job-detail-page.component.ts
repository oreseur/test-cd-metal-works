import {AfterViewInit, Component, ElementRef, Input, OnInit, ViewChild} from '@angular/core';
import { Navigation, Pagination } from 'swiper/modules';
import { register } from 'swiper/element/bundle';
import { Carousel, initTWE } from 'tw-elements';
import {ActivatedRoute} from "@angular/router";

@Component({
  selector: 'app-job-details-page',
  templateUrl: './job-detail-page.component.html',
  styleUrls: ['./job-detail-page.component.scss']
})
export class JobDetailPageComponent implements OnInit, AfterViewInit {
  @ViewChild('carousel') carouselElement: ElementRef;
  jobName: string;

  imageOne: string;
  imageTwo: string;
  imageThree: string;
  imageFour: string;

  constructor(private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.jobName = params.get('jobName');
      console.log('ngOnInit(): jobName', this.jobName);
      // Here you can set other variables based on the name
      this.setVariablesBasedOnName(this.jobName);
    });
  }

  ngAfterViewInit(): void {
    // Initialize tw-elements Carousel
    initTWE({ Carousel: Carousel });
  }

  setVariablesBasedOnName(name: string): void {
    console.log('setVariablesBasedOnName(): name', name);
    if (name === 'bitcoin') {
      this.imageOne = 'assets/barstow-bitcoin-pics/Barstow1.jpeg';
      this.imageTwo = 'assets/barstow-bitcoin-pics/Barstow2.jpeg';
      this.imageThree = 'assets/barstow-bitcoin-pics/Barstow3.jpeg';
      this.imageFour = 'assets/barstow-bitcoin-pics/Barstow4.jpeg';
    } else if (name === 'fresca') {
      this.imageOne = 'assets/fresca-corn-pics/piping-1.jpeg';
      this.imageTwo = 'assets/fresca-corn-pics/piping-2.jpeg';
      this.imageThree = 'assets/fresca-corn-pics/piping-3.jpeg';
      this.imageFour = 'assets/fresca-corn-pics/piping-4.jpeg';
    } else if (name === 'findlay') {
      this.imageOne = 'assets/findlay-pics/findlay-1.jpeg';
      this.imageTwo = 'assets/findlay-pics/findlay-2.jpeg';
      this.imageThree = 'assets/findlay-pics/findlay-3.jpeg';
      this.imageFour = 'assets/findlay-pics/findlay-4.jpeg';
    } else if (name === 'tv-farms') {
      this.imageOne = 'assets/tv-farms-pics/tv-1.jpg';
      this.imageTwo = 'assets/tv-farms-pics/tv-2.jpg';
      this.imageThree = 'assets/tv-farms-pics/tv-3.jpg';
      this.imageFour = 'assets/tv-farms-pics/tv-4.jpg';
    }
    // Implement your logic to set variables based on the name
  }
}
