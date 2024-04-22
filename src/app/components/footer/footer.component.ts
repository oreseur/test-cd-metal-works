import { Component } from '@angular/core';
import {faArrowRight} from "@fortawesome/free-solid-svg-icons";

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  toggleMenu(){

    const icon = document.getElementById('bgIcon');
    const childEle = !! icon ? icon.children : null;

    if (childEle) {
      childEle[0].classList.toggle('hidden');
      childEle[1].classList.toggle('hidden');
    }

    // @ts-ignore
    document.getElementById('MobileNavigation').classList.toggle('hidden');

  }

    protected readonly faArrowRight = faArrowRight;
}
