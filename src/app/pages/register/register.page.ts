import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { 
  IonContent, 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonItem, 
  IonLabel, 
  IonInput, 
  IonButton, 
  IonText, 
  IonSpinner 
} from '@ionic/angular/standalone';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonText,
    IonSpinner
  ]
})
export class RegisterPage {
  email = '';
  password = '';
  confirm = '';
  error = '';
  loading = false;

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  async doRegister() {
    this.error = '';
    if (this.password !== this.confirm) {
      this.error = 'Las contraseñas no coinciden';
      return;
    }

    this.loading = true;
    try {
      await this.auth.register(this.email, this.password);
      alert('✅ Cuenta creada. Revisa tu correo y verifica tu cuenta antes de iniciar sesión.');
      this.router.navigate(['/login']);
    } catch (e: any) {
      this.error = e?.message || 'Error al registrar';
    } finally {
      this.loading = false;
    }
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
