import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-ad-modal',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './ad-modal.component.html',
    styleUrls: ['./ad-modal.component.css']
})
export class AdModalComponent {
    @Input() isOpen = false;
    @Input() selectedAd: any = null;
    @Input() hideContactInfo = false;
    @Output() close = new EventEmitter<void>();

    // Form Model
    adForm = {
        brandName: '',
        description: '',
        email: '',
        mobile: '',
        website: '',
        duration: 'daily',
        image: null as File | null
    };

    // Validation Errors
    validationErrors = {
        brandName: '',
        description: ''
    };

    // Banned Words List
    private bannedWords = ['spam', 'scam', 'fake', 'illegal', 'hack'];

    onClose() {
        this.close.emit();
        this.resetForm();
    }

    resetForm() {
        this.adForm = {
            brandName: '',
            description: '',
            email: '',
            mobile: '',
            website: '',
            duration: 'daily',
            image: null
        };
        this.validationErrors = {
            brandName: '',
            description: ''
        };
    }

    checkContent(field: 'brandName' | 'description') {
        const text = this.adForm[field].toLowerCase();
        const foundBannedWord = this.bannedWords.some(word => text.includes(word));

        if (foundBannedWord) {
            this.validationErrors[field] = 'This content does not meet our guidelines.';
        } else {
            this.validationErrors[field] = '';
        }
    }

    onFileSelected(event: any) {
        const file = event.target.files[0];
        if (file) {
            this.adForm.image = file;
        }
    }

    onSubmit(form: any) {
        // Trigger content check before submission
        this.checkContent('brandName');
        this.checkContent('description');

        if (form.valid && !this.validationErrors.brandName && !this.validationErrors.description) {
            console.log('Form Submitted', this.adForm);
            // Add logic to save ad
            this.onClose();
        } else {
            // Mark all controls as touched to trigger validation messages
            Object.values(form.controls).forEach((control: any) => {
                control.markAsTouched();
            });
        }
    }
}
