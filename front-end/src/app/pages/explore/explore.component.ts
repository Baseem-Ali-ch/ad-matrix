import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdGridComponent } from '../../components/ad-grid/ad-grid.component';
import { AdService } from '../../services/ad.service';
import { ModalService } from '../../services/modal.service';

@Component({
    selector: 'app-explore',
    standalone: true,
    imports: [CommonModule, AdGridComponent],
    template: `
    <app-ad-grid [ads]="ads" (adClick)="onAdClick($event)"></app-ad-grid>
  `
})
export class ExploreComponent {
    private adService = inject(AdService);
    private modalService = inject(ModalService);
    ads = this.adService.getAllAds();

    onAdClick(ad: any) {
        this.modalService.open(ad);
    }
}
