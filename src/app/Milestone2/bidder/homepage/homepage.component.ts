import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth.service';
import { ListingService } from '../../../services/listing.service';

@Component({
  selector: 'app-homepage',
  standalone: true,
  templateUrl: './homepage.component.html',
  styleUrls: ['./homepage.component.css'],
  imports: [CommonModule, FormsModule],
})
export class HomepageComponent implements OnInit {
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
      console.log('User Data:', user);
      if (user) {
        this.username = user.username || 'User';
        this.email = user.email || 'No Email';
        this.role = user.role || 'No Role';
  
        console.log('Role:', this.role);
        if (this.role === 'Bidder') {
          console.log('Fetching all listings...');
          this.listingService.getAllListings().then((listings) => {
            console.log('Listings:', listings);
            this.allProducts = listings;
          }).catch((error) => {
            console.error('Error fetching all listings:', error);
          });
        } else {
          console.error('User is not a bidder.');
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

  searchProducts() {
    if (!this.searchQuery.trim()) return this.products;
    return this.products.filter((product) =>
      product.name.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }
}
