import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
    selector: 'app-ad-grid',
    standalone: true,
    imports: [CommonModule, MatTooltipModule],
    templateUrl: './ad-grid.component.html',
    styleUrls: ['./ad-grid.component.css']
})
export class AdGridComponent {
    @Input() ads: any[] = [];
    @Input() showEmptyState: boolean = false;
    @Output() adClick = new EventEmitter<any>();

    getGridColumns() {
        return 'repeat(auto-fill, minmax(120px, 1fr))';
    }
}
