import {Component, ViewChild} from '@angular/core';
import {ModalComponent} from "../../components/modal/modal.component";

@Component({
  selector: 'app-services-page',
  templateUrl: './services-page.component.html',
  styleUrls: ['./services-page.component.scss']
})
export class ServicesPageComponent {
  @ViewChild('customFabricationModal') customFabricationModal: ModalComponent;
  @ViewChild('structuralSteelModal') structuralSteelModal: ModalComponent;
  @ViewChild('pipingModal') pipingModal: ModalComponent;
  @ViewChild('plasmaModal') plasmaModal: ModalComponent;

  showCustomFabService() {
    this.customFabricationModal.show()
  }

  showStructuralService() {
    this.structuralSteelModal.show()
  }

  showPipingService() {
    this.pipingModal.show()
  }

  showPlasmaService() {
    this.plasmaModal.show()
  }
}
