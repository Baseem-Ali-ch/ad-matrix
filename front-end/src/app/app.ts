import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { AdModalComponent } from './components/ad-modal/ad-modal.component';
import { ModalService } from './services/modal.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent, AdModalComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  private modalService = inject(ModalService);

  // Expose signals
  isOpen = this.modalService.isOpen;
  selectedAd = this.modalService.selectedAd;
  modalOptions = this.modalService.options;

  closeModal() {
    this.modalService.close();
  }
}
