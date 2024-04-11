import { Component, ChangeDetectorRef } from '@angular/core';
import { DomSanitizer, SafeStyle } from '@angular/platform-browser';

@Component({
  selector: 'app-gallery-page',
  templateUrl: './gallery-page.component.html',
  styleUrls: ['./gallery-page.component.scss']
})
export class GalleryPageComponent {
  backgroundImageUrl: SafeStyle = '';

  constructor(private sanitizer: DomSanitizer, private cd: ChangeDetectorRef) {}

  onMouseOver(imageUrl: string): void {
    this.backgroundImageUrl = this.sanitizer.bypassSecurityTrustStyle(`url(${imageUrl})`);
    this.cd.detectChanges(); // Manually trigger change detection
  }

  onMouseOut(): void {
    this.backgroundImageUrl = '';
    this.cd.detectChanges(); // Manually trigger change detection
  }
}
