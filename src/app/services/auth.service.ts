import { Firestore, doc, getDoc, setDoc } from '@angular/fire/firestore';
import { inject, Injectable } from '@angular/core';
import { Auth, createUserWithEmailAndPassword, sendPasswordResetEmail, signInWithEmailAndPassword, signOut, updateProfile } from '@angular/fire/auth';
import { catchError, from, map, Observable, switchMap } from 'rxjs';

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
          return setDoc(userRef, { username, email, role });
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

  login(email: string, password: string): Observable<{ email: string; username: string; role: string } | null> {
    return from(signInWithEmailAndPassword(this.firebaseAuth, email, password)).pipe(
      switchMap((userCredential) => {
        const user = userCredential.user;
        const userRef = doc(this.firestore, `users/${user.uid}`);
        return from(getDoc(userRef)).pipe(
          map((docSnapshot) => {
            if (docSnapshot.exists()) {
              const userData = docSnapshot.data() as { role: string };
              return {
                email: user.email || '',
                username: user.displayName || '',
                role: userData.role,
              };
            }
            return null;
          })
        );
      }),
      catchError((error) => {
        console.error('Login Error:', error);
        throw error;
      })
    );
  }
  

  getCurrentUser(): Observable<{ email: string; username: string; role: string } | null> {
    return new Observable((observer) => {
      const user = this.firebaseAuth.currentUser;
      if (user) {
        const userRef = doc(this.firestore, `users/${user.uid}`);
        getDoc(userRef)
          .then((docSnapshot) => {
            if (docSnapshot.exists()) {
              const userData = docSnapshot.data() as { role: string };
              observer.next({
                email: user.email || '',
                username: user.displayName || '',
                role: userData.role,
              });
            } else {
              observer.next(null);
            }
            observer.complete();
          })
          .catch((error) => {
            observer.error(error);
          });
      } else {
        observer.next(null);
        observer.complete();
      }
    });
  }

  logout(): Observable<void> {
    return from(signOut(this.firebaseAuth)).pipe(
      map(() => {}),
      catchError((error) => {
        console.error('Logout Error:', error);
        throw error;
      })
    );
  }

  sendPasswordResetEmail(email: string): Observable<void> {
    return from(sendPasswordResetEmail(this.firebaseAuth, email)).pipe(
      catchError((error) => {
        console.error('Error sending password reset email:', error);
        throw error;
      })
    );
  }
}