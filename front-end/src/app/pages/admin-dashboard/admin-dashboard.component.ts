import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../services/admin.service';
import { AdGridComponent } from '../../components/ad-grid/ad-grid.component';
import { AdService } from '../../services/ad.service';
import { ModalService } from '../../services/modal.service';

@Component({
    selector: 'app-admin-dashboard',
    standalone: true,
    imports: [CommonModule, AdGridComponent],
    templateUrl: './admin-dashboard.component.html',
    styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent {
    adminService = inject(AdminService);
    adService = inject(AdService);
    modalService = inject(ModalService);

    // Dashboard Signals
    stats = this.adminService.stats;
    pendingAds = this.adminService.pendingAds;
    users = this.adminService.users;
    systemHealth = this.adminService.systemHealth;
    alerts = this.adminService.alerts;

    // Grid Data
    allAds = this.adService.getAllAds();

    // Navigation / Tabs (if simpler for mobile)
    currentView = 'overview';

    onApproveAd(id: number) {
        this.adminService.approveAd(id);
    }

    onRejectAd(id: number) {
        this.adminService.rejectAd(id);
    }

    onGridAdClick(ad: any) {
        this.modalService.open(ad);
    }

    // Refresh mechanism
    refreshData() {
        // Simulate refresh
        this.stats.update(s => ({ ...s, pendingReview: s.pendingReview + Math.floor(Math.random() * 2) }));
    }
}
