import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-list-product',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './list-product.component.html',
  styleUrl: './list-product.component.css'
})
export class ListProductComponent {

  productForm: FormGroup;
  categories = ['Automobiles', 'Electronics', 'Fashion', 'Books', 'Art & Handirafts', 'Furniture', 'Other'];
  sessionTimes = ['10:00 AM', '12:00 PM', '02:00 PM', '04:00 PM'];
  selectedImage: File | null = null;

  constructor(private fb: FormBuilder){
    this.productForm = this.fb.group({
      productName: ['', Validators.required],
      minimumPrice: ['', [Validators.required, Validators.min(0)]],
      productCategory: ['', Validators.required],
      sessionDate: ['', Validators.required],
      sessionTime: ['', Validators.required],
      productImage: [null]
    });
  }

  onSubmit(){
    if (this.productForm.valid){
      const formData = new FormData();
      formData.append('productName', this.productForm.value.productName);
      formData.append('minimumPrice', this.productForm.value.minimumPrice);
      formData.append('productCategory', this.productForm.value.productCategory);
      formData.append('sessionDate', this.productForm.value.sessionDate);
      formData.append('sessionTime', this.productForm.value.sessionTime);

      if (this.selectedImage){
        formData.append('productImage', this.productForm.value.productImage);
      }

      alert("Product registered!");
    }
  }

  onImageUpload(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.selectedImage = input.files[0];
    }
  }

  onCancel() {
    this.productForm.reset();
  }
} 