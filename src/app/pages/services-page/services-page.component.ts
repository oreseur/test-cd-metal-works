import {Component, ViewChild, OnDestroy, Renderer2, AfterViewInit} from '@angular/core';
import { ModalComponent } from "../../components/modal/modal.component";

@Component({
  selector: 'app-services-page',
  templateUrl: './services-page.component.html',
  styleUrls: ['./services-page.component.scss']
})
export class ServicesPageComponent implements AfterViewInit, OnDestroy {
  @ViewChild('customFabricationModal') customFabricationModal: ModalComponent;
  @ViewChild('structuralSteelModal') structuralSteelModal: ModalComponent;
  @ViewChild('pipingModal') pipingModal: ModalComponent;
  @ViewChild('plasmaModal') plasmaModal: ModalComponent;

  private listener: () => void;

  constructor(private renderer: Renderer2) {}

  ngAfterViewInit() {
    // Set up the listener after the view has been initialized
    this.listener = this.renderer.listen('document', 'click', (event: MouseEvent) => this.onClickOutside(event));
  }

  ngOnDestroy() {
    this.listener();  // Clean up the listener when the component is destroyed
  }

  private onClickOutside(event: MouseEvent) {
    if (!this.customFabricationModal.contains(event.target as HTMLElement)) {
      this.customFabricationModal.close();
    }
    if (!this.structuralSteelModal.contains(event.target as HTMLElement)) {
      this.structuralSteelModal.close();
    }
    if (!this.pipingModal.contains(event.target as HTMLElement)) {
      this.pipingModal.close();
    }
    if (!this.plasmaModal.contains(event.target as HTMLElement)) {
      this.plasmaModal.close();
    }
  }

  showCustomFabService(event: MouseEvent) {
    event.stopPropagation(); // Prevent the click from bubbling up to the document level
    this.customFabricationModal.show();
  }

  showStructuralService(event: MouseEvent) {
    event.stopPropagation();
    this.structuralSteelModal.show();
  }

  showPipingService(event: MouseEvent) {
    event.stopPropagation();
    this.pipingModal.show();
  }

  showPlasmaService(event: MouseEvent) {
    event.stopPropagation();
    this.plasmaModal.show();
  }
}
