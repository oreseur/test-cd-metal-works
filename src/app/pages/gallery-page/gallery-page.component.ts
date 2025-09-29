import { Component } from '@angular/core';
import { DomSanitizer, SafeStyle } from '@angular/platform-browser';

@Component({
  selector: 'app-gallery-page',
  templateUrl: './gallery-page.component.html',
  styleUrls: ['./gallery-page.component.scss']
})
export class GalleryPageComponent {
  // double buffer
  heroAUrl: SafeStyle | null = null;
  heroBUrl: SafeStyle | null = null;
  showA = true;

  private debounceId?: any;
  private currentUrl = '';

  constructor(private sanitizer: DomSanitizer) {}

  setHero(url: string): void {
    if (!url || url === this.currentUrl) return;

    // tiny debounce to smooth fast cursor moves between tiles
    clearTimeout(this.debounceId);
    this.debounceId = setTimeout(() => {
      // preload to avoid first-frame flash
      const img = new Image();
      img.src = url;

      const safe = this.sanitizer.bypassSecurityTrustStyle(`url("${url}")`);
      if (this.showA) {
        this.heroBUrl = safe;
        // flip on next tick so CSS transition runs
        requestAnimationFrame(() => this.showA = false);
      } else {
        this.heroAUrl = safe;
        requestAnimationFrame(() => this.showA = true);
      }
      this.currentUrl = url;
    }, 70); // ~1 frame @ 60-120Hz
  }

  clearHero(): void {
    clearTimeout(this.debounceId);
    this.currentUrl = '';
    // fade both out by clearing urls (or just hide both)
    this.heroAUrl = null;
    this.heroBUrl = null;
    // keep showA as-is; next hover will populate the hidden layer then flip
  }
}
