import { Firestore, collection, addDoc, query, where, getDocs, Timestamp } from '@angular/fire/firestore';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ListingService {
  firestore = inject(Firestore);

  addListing(
    name: string,
    minimumprice: number,
    category: string,
    auctioneerId: string,
    sessionDate: string,
    sessionTime: string,
    image: string
  ) {
    const listingsRef = collection(this.firestore, 'listings');
    return addDoc(listingsRef, {
      name,
      minimumprice,
      category,
      auctioneerId,
      sessionDate,
      sessionTime,
      image,
      createdAt: Timestamp.now(),
    });
  }

  getAllListings(): Promise<any[]> {
    const listingsRef = collection(this.firestore, 'listings');
    return getDocs(listingsRef).then((querySnapshot) => {
      const listings: any[] = [];
      querySnapshot.forEach((doc) => {
        listings.push({ id: doc.id, ...doc.data() });
      });
      return listings;
    });
  }
  

  getListingsByAuctioneer(email: string): Promise<any[]> {
    const listingsRef = collection(this.firestore, 'listings');
    const q = query(listingsRef, where('auctioneerId', '==', email));
    return getDocs(q).then((querySnapshot) => {
      const listings: any[] = [];
      querySnapshot.forEach((doc) => {
        listings.push({ id: doc.id, ...doc.data() });
      });
      return listings;
    });
  }
}
