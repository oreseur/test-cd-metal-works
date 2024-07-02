import { Component, Input, NgZone, ElementRef } from '@angular/core';
import to from 'await-to-js';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss']
})
export class ModalComponent {
  @Input() title = null;

  @Input() content = false;

  @Input() width = '80vw';

  @Input() height = '80vh';

  _show = false;


  constructor(private zone: NgZone,
              private elementRef: ElementRef) {}

  show(): void {
    this.zone.run((): void => {
      this._show = true;
    });
  }

  close(): void {
    this.zone.run((): void => {
      this._show = false;
    });
  }

  contains(target: HTMLElement): boolean {
    return this.elementRef.nativeElement.contains(target);
  }
}
