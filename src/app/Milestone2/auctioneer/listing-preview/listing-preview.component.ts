import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-listing-preview',
  standalone: true,
  templateUrl: './listing-preview.component.html',
  styleUrls: ['./listing-preview.component.css'],
})
export class PreviewListingComponent {
  @Input() listingData: any;
  @Output() closeModal = new EventEmitter<void>();
  @Output() confirmSubmission = new EventEmitter<void>();

  closePreview() {
    this.closeModal.emit();
  }

  confirmPreview() {
    this.confirmSubmission.emit();
  }
}