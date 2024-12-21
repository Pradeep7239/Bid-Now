import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-listing-preview',
  templateUrl: './listing-preview.component.html',
  styleUrls: ['./listing-preview.component.css']
})
export class ListingPreviewComponent implements OnInit {
  productName: string='';
  minimumPrice: number=0;
  productCategory: string='';
  sessionDate: string='';
  sessionTime: string='';
  productImage: string|ArrayBuffer|null=null;


  constructor(private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.productName = params['productName'];
      this.minimumPrice = params['minimumPrice'];
      this.productCategory = params['productCategory'];
      this.sessionDate = params['sessionDate'];
      this.sessionTime = params['sessionTime'];
      this.productImage=params['productImage'];

    });
  }
}
