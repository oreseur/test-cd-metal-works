import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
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
}
