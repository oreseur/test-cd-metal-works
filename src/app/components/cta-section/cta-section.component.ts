import { Component } from '@angular/core';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'

@Component({
  selector: 'app-cta-section',
  templateUrl: './cta-section.component.html',
  styleUrls: ['./cta-section.component.scss']
})
export class CtaSectionComponent {
  faArrowRight = faArrowRight;
}
