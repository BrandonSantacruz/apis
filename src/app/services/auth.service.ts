// src/app/services/auth.service.ts
import { Injectable } from '@angular/core';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail, sendEmailVerification, signOut } from 'firebase/auth';
import { app } from '../firebase.config';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private auth = getAuth(app);

  constructor() { }

  async register(email: string, password: string) {
    const cred = await createUserWithEmailAndPassword(this.auth, email, password);
    // send verification email
    if (cred.user && !cred.user.emailVerified) {
      await sendEmailVerification(cred.user);
    }
    return cred;
  }

  async login(email: string, password: string) {
    return await signInWithEmailAndPassword(this.auth, email, password);
  }

  async logout() {
    return await signOut(this.auth);
  }

  async resetPassword(email: string) {
    return await sendPasswordResetEmail(this.auth, email);
  }

  currentUser() {
    return this.auth.currentUser;
  }
}
