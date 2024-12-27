import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ListProductComponent } from '../list-product/list-product.component';
import { PreviewListingComponent } from '../listing-preview/listing-preview.component';
import { AuthService } from '../../../services/auth.service';
import { ListingService } from '../../../services/listing.service';

@Component({
  selector: 'app-auctioneerdashboard',
  standalone: true,
  templateUrl: './auctioneerdashboard.component.html',
  styleUrls: ['./auctioneerdashboard.component.css'],
  imports: [CommonModule, ListProductComponent, PreviewListingComponent],
})
export class AuctioneerdashboardComponent implements OnInit {
  isAddListingModalOpen = false;
  isPreviewListingModalOpen = false;
  previewData: any = null;

  username: string = '';
  email: string = '';
  role: string = '';

  products = [
    {
      name: 'Mona Lisa Miniature',
      category: 'art-handirafts',
      price: 6500,
      image:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg/1200px-Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg',
    },
    {
      name: 'HP Pavilion x360',
      category: 'electronics',
      price: 10500,
      image:
        'https://computechstore.in/wp-content/uploads/2022/12/HP-Pavilion-x360-Convertible-14-dy0208TU-7.jpg',
    },
    {
      name: 'Antique Dresser',
      category: 'furniture',
      price: 5000,
      image:
        'https://i.pinimg.com/736x/78/c2/67/78c267b9e3b62f3f2b0b584be6b3ec6c.jpg',
    },
    {
      name: 'Celtic Medieval Dress',
      category: 'fashion',
      price: 12500,
      image:
        'https://i.pinimg.com/736x/9b/60/11/9b60119879ba4c1a27efb44dacae07c9.jpg',
    },
    {
      name: 'Mona Lisa Miniature',
      category: 'art-handirafts',
      price: 6500,
      image:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg/1200px-Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg',
    },
    {
      name: 'HP Pavilion x360',
      category: 'electronics',
      price: 10500,
      image:
        'https://computechstore.in/wp-content/uploads/2022/12/HP-Pavilion-x360-Convertible-14-dy0208TU-7.jpg',
    },
    {
      name: 'Antique Dresser',
      category: 'furniture',
      price: 5000,
      image:
        'https://i.pinimg.com/736x/78/c2/67/78c267b9e3b62f3f2b0b584be6b3ec6c.jpg',
    },
    {
      name: 'Celtic Medieval Dress',
      category: 'fashion',
      price: 12500,
      image:
        'https://i.pinimg.com/736x/9b/60/11/9b60119879ba4c1a27efb44dacae07c9.jpg',
    },
    {
      name: 'Mona Lisa Miniature',
      category: 'art-handirafts',
      price: 6500,
      image:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg/1200px-Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg',
    },
    {
      name: 'HP Pavilion x360',
      category: 'electronics',
      price: 10500,
      image:
        'https://computechstore.in/wp-content/uploads/2022/12/HP-Pavilion-x360-Convertible-14-dy0208TU-7.jpg',
    },
    {
      name: 'Antique Dresser',
      category: 'furniture',
      price: 5000,
      image:
        'https://i.pinimg.com/736x/78/c2/67/78c267b9e3b62f3f2b0b584be6b3ec6c.jpg',
    },
    {
      name: 'Celtic Medieval Dress',
      category: 'fashion',
      price: 12500,
      image:
        'https://i.pinimg.com/736x/9b/60/11/9b60119879ba4c1a27efb44dacae07c9.jpg',
    },
    {
      name: 'Mona Lisa Miniature',
      category: 'art-handirafts',
      price: 6500,
      image:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg/1200px-Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg',
    },
    {
      name: 'HP Pavilion x360',
      category: 'electronics',
      price: 10500,
      image:
        'https://computechstore.in/wp-content/uploads/2022/12/HP-Pavilion-x360-Convertible-14-dy0208TU-7.jpg',
    },
    {
      name: 'Antique Dresser',
      category: 'furniture',
      price: 5000,
      image:
        'https://i.pinimg.com/736x/78/c2/67/78c267b9e3b62f3f2b0b584be6b3ec6c.jpg',
    },
    {
      name: 'Celtic Medieval Dress',
      category: 'fashion',
      price: 12500,
      image:
        'https://i.pinimg.com/736x/9b/60/11/9b60119879ba4c1a27efb44dacae07c9.jpg',
    },
  ];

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
      } else {
        console.error('User not logged in or user data is unavailable.');
        this.router.navigate(['/login']);
      }
    });
  }

  activeCategory: string = 'all';

  filterProducts(category: string) {
    this.activeCategory = category;
    if (category !== 'all') {
      this.products = this.products.filter(
        (product) => product.category.toLowerCase() === category.toLowerCase()
      );
    } else {
      this.products = [...this.products];
    }
    console.log(`Filtering by category: ${category}`);
    console.log(this.products);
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