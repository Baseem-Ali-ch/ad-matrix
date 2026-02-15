import { Injectable, signal } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class ModalService {
    isOpen = signal(false);
    selectedAd = signal<any>(null);
    options = signal<{ hideContactInfo?: boolean }>({});

    open(ad: any, options: { hideContactInfo?: boolean } = {}) {
        this.selectedAd.set(ad);
        this.options.set(options);
        this.isOpen.set(true);
    }

    close() {
        this.isOpen.set(false);
        this.selectedAd.set(null);
    }
}
