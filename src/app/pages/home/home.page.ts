// src/app/pages/home/home.page.ts
import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonImg,
  IonSpinner,
  IonIcon,
} from '@ionic/angular/standalone';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonButton,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonImg,
    IonSpinner,
    IonIcon,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class HomePage implements OnInit {
  joke: any = null;
  catImage: string | null = null;
  dogImage: string | null = null;
  loading = false;
  error = '';

  constructor(
    private api: ApiService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    // Puedes auto-cargar algo si deseas
  }

  async logout() {
    await this.auth.logout();
    this.router.navigate(['/login']);
  }

  getAll() {
    this.error = '';
    this.loading = true;

    // ✅ Chiste
    this.api.getJoke().subscribe({
      next: (j) => {
        this.joke = j;
        this.loading = false;
      },
      error: () => {
        this.error = 'Error al obtener chiste';
        this.loading = false;
      },
    });

    // ✅ Gato
    this.api.getCatImage().subscribe({
      next: (c) => {
        if (Array.isArray(c) && c.length) this.catImage = c[0].url;
        else if (c?.url) this.catImage = c.url;
      },
      error: () => {},
    });

    // ✅ Perro
    this.api.getDogImage().subscribe({
      next: (d) => {
        if (d?.message) this.dogImage = d.message;
      },
      error: () => {},
    });
  }

  fetchJoke() {
    this.api.getJoke().subscribe({
      next: (j) => (this.joke = j),
      error: () => (this.error = 'Error al obtener chiste'),
    });
  }

  fetchCat() {
    this.api
      .getCatImage()
      .subscribe((c) => (this.catImage = c?.[0]?.url || null));
  }

  fetchDog() {
    this.api
      .getDogImage()
      .subscribe((d) => (this.dogImage = d?.message || null));
  }
}
