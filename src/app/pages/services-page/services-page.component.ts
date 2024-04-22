import {Component, ViewChild} from '@angular/core';
import {ModalComponent} from "../../components/modal/modal.component";

@Component({
  selector: 'app-services-page',
  templateUrl: './services-page.component.html',
  styleUrls: ['./services-page.component.scss']
})
export class ServicesPageComponent {
  @ViewChild('serviceModal') serviceModal: ModalComponent;

  showWeldingService() {
    this.serviceModal.show()
  }
}
