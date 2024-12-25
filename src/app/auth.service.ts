import { Firestore, doc, setDoc } from '@angular/fire/firestore';
import { inject, Injectable } from '@angular/core';
import { Auth, createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile, User } from '@angular/fire/auth';
import { catchError, from, map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  firebaseAuth = inject(Auth);
  firestore = inject(Firestore);

  register(
    email: string,
    username: string,
    password: string,
    role: 'Admin' | 'Auctioneer' | 'Bidder'
  ): Observable<void> {
    const createUserPromise = createUserWithEmailAndPassword(this.firebaseAuth, email, password).then(
      (userCredential) => {
        console.log('User created:', userCredential.user);
        return updateProfile(userCredential.user, {
          displayName: username,
        }).then(() => {
          const userRef = doc(this.firestore, `users/${userCredential.user.uid}`);
          return setDoc(userRef, { role });
        });
      }
    );

    return from(createUserPromise).pipe(
      map(() => {}),
      catchError((error) => {
        console.error('Registration Error:', error);
        throw error;
      })
    );
  }

  login(email: string, password: string): Observable<any> {
    return new Observable((observer) => {
      signInWithEmailAndPassword(this.firebaseAuth, email, password)
        .then((userCredential) => {
          observer.next(userCredential.user);
          observer.complete();
        })
        .catch((error) => {
          observer.error(error);
        });
    });
  }

  getCurrentUser(): Observable<User | null> {
    return new Observable((observer) => {
      const user = this.firebaseAuth.currentUser;
      if (user) {
        observer.next(user);
      } else {
        observer.next(null);
      }
      observer.complete();
    });
  }
}