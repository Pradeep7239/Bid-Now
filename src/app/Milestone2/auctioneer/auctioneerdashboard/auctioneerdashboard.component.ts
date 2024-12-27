import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ListProductComponent } from '../list-product/list-product.component';
import { PreviewListingComponent } from '../listing-preview/listing-preview.component';
import { AuthService } from '../../../services/auth.service';
import { ListingService } from '../../../services/listing.service';

@Component({
  selector: 'app-auctioneerdashboard',
  standalone: true,
  templateUrl: './auctioneerdashboard.component.html',
  styleUrls: ['./auctioneerdashboard.component.css'],
  imports: [CommonModule, FormsModule, ListProductComponent, PreviewListingComponent],
})
export class AuctioneerdashboardComponent implements OnInit {
  isAddListingModalOpen = false;
  isPreviewListingModalOpen = false;
  previewData: any = null;
  searchQuery: string = '';
  username: string = '';
  email: string = '';
  role: string = '';
  allProducts: any[] = [];
  products: any[] = [];

  constructor(
    private router: Router,
    private authService: AuthService,
    private listingService: ListingService
  ) {}

  ngOnInit() {
    this.authService.getCurrentUser().subscribe((user) => {
      if (user) {
        this.username = user.username || 'User';
        this.email = user.email || 'No Email';
        this.role = user.role || 'No Role';
  
        if (this.role === 'Auctioneer') {
          this.listingService.getListingsByAuctioneer(this.email).then((listings) => {
            this.allProducts = listings;
            this.products = [...this.allProducts];
          }).catch((error) => {
            console.error('Error fetching auctioneer listings:', error);
          });
        } else {
          console.error('User is not an auctioneer.');
          this.router.navigate(['/']);
        }
      } else {
        console.error('User not logged in or user data is unavailable.');
        this.router.navigate(['/login']);
      }
    });
  }

  activeCategory: string = 'all';

  filterProducts(category: string) {
    this.activeCategory = category;
    if (category === 'all') {
      this.products = [...this.allProducts];
    } else {
      this.products = this.allProducts.filter(
        (product) => product.category.toLowerCase() === category.toLowerCase()
      );
    }
  }  
  

  openAddListingModal() {
    this.isAddListingModalOpen = true;
    this.isPreviewListingModalOpen = false;
  }

  closeAddListingModal() {
    this.isAddListingModalOpen = false;
  }

  confirmListingSubmission(data: any) {
    this.submitListing(data);
  }

  showPreviewModal(data: any) {
    this.previewData = data;
    this.isAddListingModalOpen = false;
    this.isPreviewListingModalOpen = true;
  }

  closePreviewModal() {
    this.isPreviewListingModalOpen = false;
  }

  logout() {
    this.authService.logout().subscribe({
      next: () => {
        this.router.navigate(['/login']);
      },
      error: (error) => {
        console.error('Logout failed', error);
      },
    });
  }

  getAuctioneerId(): void {
    this.authService.getCurrentUser().subscribe((user) => {
      if (user) {
        this.submitListing(user);
      } else {
        console.error('No auctioneer logged in or role mismatch');
      }
    });
  }

  searchProducts() {
    if (!this.searchQuery.trim()) return this.products;
    return this.products.filter((product) =>
      product.name.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }

  submitListing(listingData: any) {
    this.authService.getCurrentUser().subscribe((user) => {
      if (user && user.email) {
        const auctioneerId = user.email;
        const {
          productName,
          minimumPrice,
          productCategory,
          sessionDate,
          sessionTime,
          productImage,
        } = listingData;
        this.listingService
          .addListing(
            productName,
            minimumPrice,
            productCategory,
            auctioneerId,
            sessionDate,
            sessionTime,
            productImage
          )
          .then(() => {
            console.log('Listing added successfully');
            this.closeAddListingModal();
          })
          .catch((error) => {
            console.error('Error adding listing:', error);
          });
      } else {
        console.error('Auctioneer not logged in or missing email in user data');
      }
    });
  }
}