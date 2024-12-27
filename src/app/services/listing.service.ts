import { Firestore, collection, addDoc, Timestamp, getDocs } from '@angular/fire/firestore';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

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
  

  getAllListings(): Observable<any[]> {
    const listingsRef = collection(this.firestore, 'listings');
    return new Observable((observer) => {
      getDocs(listingsRef).then((querySnapshot) => {
        const listings = querySnapshot.docs.map((doc) => doc.data());
        observer.next(listings);
        observer.complete();
      }).catch((error) => {
        observer.error(error);
      });
    });
  }
}
