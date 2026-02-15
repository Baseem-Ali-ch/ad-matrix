import { Injectable, signal } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class AdminService {
    // Stats
    stats = signal({
        totalActiveAds: 42,
        activeAdsTrend: 'up', // 'up' | 'down'
        pendingReview: 12,
        revenueToday: 1250,
        revenueMonth: 45000,
        totalUsers: 156,
        gridOccupancy: 42 // percentage
    });

    // Mock Pending Ads for Moderation Queue
    pendingAds = signal([
        {
            id: 101,
            brand: 'Neon Cola',
            email: 'marketing@neoncola.com',
            image: 'https://picsum.photos/seed/cola/200',
            timestamp: new Date(),
            duration: 'weekly',
            paymentStatus: 'Paid',
            safetyScore: 98,
            contentScore: 100
        },
        {
            id: 102,
            brand: 'Cyber Motors',
            email: 'sales@cybermotors.com',
            image: 'https://picsum.photos/seed/motor/200',
            timestamp: new Date(Date.now() - 3600000),
            duration: 'monthly',
            paymentStatus: 'Unpaid',
            safetyScore: 85,
            contentScore: 90
        },
        {
            id: 103,
            brand: 'Glitch Fashion',
            email: 'contact@glitch.style',
            image: 'https://picsum.photos/seed/fashion/200',
            timestamp: new Date(Date.now() - 7200000),
            duration: 'daily',
            paymentStatus: 'Paid',
            safetyScore: 45, // Low score example
            contentScore: 80
        }
    ]);

    // Mock Users
    users = signal([
        { id: 1, email: 'user1@example.com', ads: 5, spent: 500, status: 'Active', activity: '2 mins ago' },
        { id: 2, email: 'spam@bot.net', ads: 0, spent: 0, status: 'Blocked', activity: '1 day ago' },
        { id: 3, email: 'vip@brand.com', ads: 20, spent: 3000, status: 'Active', activity: '1 hour ago' },
        { id: 4, email: 'newbie@test.com', ads: 1, spent: 10, status: 'Suspicious', activity: '5 mins ago' },
    ]);

    // System Health
    systemHealth = signal({
        api: true,
        stripe: true,
        database: true,
        storage: true,
        email: true,
        sms: false // Offline example
    });

    alerts = signal([
        { id: 1, type: 'Critical', message: 'High rejection rate detected', time: '10 mins ago' },
        { id: 2, type: 'Warning', message: 'Storage capacity at 85%', time: '2 hours ago' },
        { id: 3, type: 'Info', message: 'Daily backup completed', time: '4 hours ago' }
    ]);

    approveAd(id: number) {
        this.pendingAds.update(ads => ads.filter(ad => ad.id !== id));
        this.stats.update(s => ({ ...s, totalActiveAds: s.totalActiveAds + 1, pendingReview: s.pendingReview - 1 }));
    }

    rejectAd(id: number) {
        this.pendingAds.update(ads => ads.filter(ad => ad.id !== id));
        this.stats.update(s => ({ ...s, pendingReview: s.pendingReview - 1 }));
    }
}
