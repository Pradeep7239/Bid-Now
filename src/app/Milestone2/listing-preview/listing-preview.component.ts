// listing-preview.component.ts

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-listing-preview',
  templateUrl: './listing-preview.component.html',
  styleUrls: ['./listing-preview.component.css'],
})
export class ListingPreviewComponent implements OnInit {
  productName: string = '';
  minimumPrice: number = 0;
  productCategory: string = '';
  sessionDate: string = '';
  sessionTime: string = '';
  productImage: string | ArrayBuffer | null = null;

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.productName = params['productName'];
      this.minimumPrice = params['minimumPrice'];
      this.productCategory = params['productCategory'];
      this.sessionDate = params['sessionDate'];
      this.sessionTime = params['sessionTime'];
      this.productImage = params['productImage'];
    });
  }

  onEdit() {
    this.router.navigate(['/list-product'], {
      queryParams: {
        productName: this.productName,
        minimumPrice: this.minimumPrice,
        productCategory: this.productCategory,
        sessionDate: this.sessionDate,
        sessionTime: this.sessionTime,
        productImage: this.productImage,
      },
    });
  }

  onSubmit():void{
    alert('Product submitted successfully!');
    this.router.navigate(['/home']);
  }
}
