import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private loginKey = 'blog_logged_in_user';
  private registeredUserKey = 'blog_registered_user';

  login(email: string, password: string): boolean {
    if (!email || !password) {
      return false;
    }

    localStorage.setItem(this.loginKey, JSON.stringify({ email }));
    return true;
  }

  register(username: string, email: string, password: string): boolean {
    if (!username || !email || !password) {
      return false;
    }

    localStorage.setItem(this.registeredUserKey, JSON.stringify({ username, email, password }));
    return true;
  }

  logout(): void {
    localStorage.removeItem(this.loginKey);
  }

  isLoggedIn(): boolean {
    return localStorage.getItem(this.loginKey) !== null;
  }

  getUserEmail(): string {
    const user = localStorage.getItem(this.loginKey);
    return user ? JSON.parse(user).email : '';
  }
}
