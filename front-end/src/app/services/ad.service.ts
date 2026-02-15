import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class AdService {
    private ads: any[] = [];

    constructor() {
        this.generateAds();
    }

    private generateAds() {
        for (let i = 0; i < 100; i++) {
            const isOccupied = Math.random() > 0.8; // 20% occupied
            // Simulate some ads as "mine" (e.g. 50% of occupied ads)
            const isMine = isOccupied && Math.random() > 0.5;

            this.ads.push({
                id: i,
                occupied: isOccupied,
                isMine: isMine,
                brand: isOccupied ? `Brand ${i}` : null,
                description: isOccupied ? `Premium ad space for Brand ${i}.` : null,
                image: isOccupied ? `https://picsum.photos/seed/${i}/200` : null
            });
        }
    }

    getAllAds() {
        return this.ads;
    }

    getMyAds() {
        // Return a grid of same size (100) but filtering logic applied?
        // Usually "My Ads" would be a list of ads I own.
        // If we want the grid layout, we might just want to show the ads I own in their respective places?
        // Or just a list of ads I own.
        // "implement the my ads page same as the explore ads page".
        // This implies a grid view.
        // If I own slot 5 and 10, should I see a grid of 100 where only 5 and 10 are visible?
        // Or just a grid of my ads compacted?
        // "My ads page same as explore page" usually implies seeing *my* content.
        return this.ads.filter(ad => ad.isMine);
    }
}
