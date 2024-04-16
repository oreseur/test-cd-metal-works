import { Component } from '@angular/core';
import { faFacebook, faInstagram, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import {faArrowRight} from "@fortawesome/free-solid-svg-icons";


@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  faFacebook = faFacebook;
  faInstagram = faInstagram;
  faLinkedin = faLinkedin;

  toggleMenu(){

    const icon = document.getElementById('bgIcon');
    const childEle = !! icon ? icon.children : null;

    if (childEle) {
      childEle[0].classList.toggle('hidden');
      childEle[1].classList.toggle('hidden');
    }

    // @ts-ignore
    document.getElementById('MobileNavigation').classList.toggle('hidden');

    window.addEventListener('scroll', function() {
      let header = document.querySelector('.sticky-header') as any;
      header.classList.toggle('sticky', window.scrollY > 0);
    });
  }

  protected readonly faArrowRight = faArrowRight;
}
