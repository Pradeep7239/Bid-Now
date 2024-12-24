// list-product.component.ts

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-list-product',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './list-product.component.html',
  styleUrls: ['./list-product.component.css']
})
export class ListProductComponent implements OnInit {
  productForm: FormGroup;
  categories = ['Automobiles', 'Electronics', 'Fashion', 'Books', 'Art & Handirafts', 'Furniture', 'Other'];
  sessionTimes = ['10:00 AM', '12:00 PM', '02:00 PM', '04:00 PM'];
  selectedImage: File | null = null;
  imageBase64: string | null = null;
  imagePreview: string | ArrayBuffer | null = null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute // Inject ActivatedRoute to get query params
  ) {
    this.productForm = this.fb.group({
      productName: ['', Validators.required],
      minimumPrice: ['', [Validators.required, Validators.min(0)]],
      productCategory: ['', Validators.required],
      sessionDate: ['', Validators.required],
      sessionTime: ['', Validators.required],
      productImage: [null]
    });
  }

  ngOnInit(): void {
    // Capture the query parameters from the route
    this.route.queryParams.subscribe(params => {
      if (params['productName']) {
        // If parameters are available, set the form values
        this.productForm.patchValue({
          productName: params['productName'],
          minimumPrice: params['minimumPrice'],
          productCategory: params['productCategory'],
          sessionDate: params['sessionDate'],
          sessionTime: params['sessionTime']
        });

        // Set the image preview if image data exists
        this.imagePreview = params['productImage'];
        this.imageBase64 = params['imageBase64']; // This is for base64 image storage (optional)
      }
    });
  }

  onSubmit() {
    if (this.productForm.valid) {
      const formData = new FormData();
      if (this.selectedImage) {
        formData.append('productImage', this.selectedImage);
      }
      this.router.navigate(['/product-preview'], {
        queryParams: {
          productName: this.productForm.value.productName,
          minimumPrice: this.productForm.value.minimumPrice,
          productCategory: this.productForm.value.productCategory,
          sessionDate: this.productForm.value.sessionDate,
          sessionTime: this.productForm.value.sessionTime,
          imageBase64: this.imageBase64,
          productImage: this.imagePreview
        }
      });
      alert("Product updated!");
    }
  }

  onImageUpload(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.selectedImage = input.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result as string; // Set image preview
      };
      reader.readAsDataURL(this.selectedImage);
    }
  }

  onCancel() {
    this.productForm.reset();
  }
}
