import { Component } from '@angular/core'; 
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-auction-listing',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './auction-listing.component.html',
  styleUrls: ['./auction-listing.component.css'],
})
export class AuctionListProductComponent {
  productForm: FormGroup;
  products: any[] = [];
  categories = ['Automobiles', 'Electronics', 'Fashion', 'Books', 'Art & Handirafts', 'Furniture', 'Other'];
  sessionTimes = ['10:00 AM', '12:00 PM', '02:00 PM', '04:00 PM'];
  selectedImage: File | null = null;
  editMode = false;
  editIndex: number | null = null;

  constructor(private fb: FormBuilder) {
    this.productForm = this.fb.group({
      productName: ['', Validators.required],
      minimumPrice: ['', [Validators.required, Validators.min(0)]],
      productCategory: ['', Validators.required],
      sessionDate: ['', Validators.required],
      sessionTime: ['', Validators.required],
      productImage: [null],
    });
  }

  onSubmit() {
    if (this.productForm.valid) {
      const product = {
        ...this.productForm.value,
        productImage: this.selectedImage ? 
          (typeof this.selectedImage === 'string' ? this.selectedImage : URL.createObjectURL(this.selectedImage)) 
          : null,
      };
  
      if (this.editMode && this.editIndex !== null) {
        this.products[this.editIndex] = product;
        this.editMode = false;
        this.editIndex = null;
        alert('Product updated successfully!');
      } else {
        this.products.push(product);
        alert('Product added successfully!');
      }
  
      this.productForm.reset();
      this.selectedImage = null;
    }
  }
  

  onImageUpload(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.selectedImage = input.files[0];
    }
  }

  onEdit(index: number) {
    const product = this.products[index];
    this.editMode = true;
    this.editIndex = index;

    this.productForm.patchValue({
      productName: product.productName,
      minimumPrice: product.minimumPrice,
      productCategory: product.productCategory,
      sessionDate: product.sessionDate,
      sessionTime: product.sessionTime,
    });

    this.selectedImage = product.productImage;
  }

  onDelete(index: number) {
    if (confirm('Are you sure you want to delete this product?')) {
      this.products.splice(index, 1);
      alert('Product deleted successfully!');
    }
  }

  onCancel() {
    this.productForm.reset();
    this.editMode = false;
    this.editIndex = null;
    this.selectedImage = null;
  }
}
