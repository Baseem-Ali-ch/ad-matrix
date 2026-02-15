import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdGridComponent } from '../../components/ad-grid/ad-grid.component';
import { AdService } from '../../services/ad.service';
import { ModalService } from '../../services/modal.service';

@Component({
  selector: 'app-my-ads',
  standalone: true,
  imports: [CommonModule, AdGridComponent],
  template: `
    <div class="my-ads-container">
      <h2>My Ads</h2>
      <app-ad-grid [ads]="myAds" (adClick)="onAdClick($event)" [showEmptyState]="true"></app-ad-grid>
    </div>
  `,
  styles: [`
    .my-ads-container {
      padding: 0 1rem;
    }
    h2 {
      margin-top: 1rem;
      margin-bottom: 1rem;
      color: var(--accent-purple);
    }
  `]
})
export class MyAdsComponent {
  private adService = inject(AdService);
  private modalService = inject(ModalService);

  // Use property instead of getter for strict template checking or just getter
  get myAds() {
    return this.adService.getMyAds();
  }

  onAdClick(ad: any) {
    // Pass option to hide contact info for own ads
    this.modalService.open(ad, { hideContactInfo: true });
  }
}
