import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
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
  selector: 'app-reset',
  templateUrl: './reset.page.html',
  styleUrls: ['./reset.page.scss'],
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
export class ResetPage {
  email = '';
  message = '';
  error = '';
  loading = false;

  constructor(private auth: AuthService) {}

  async doReset() {
    this.message = '';
    this.error = '';
    this.loading = true;

    try {
      await this.auth.resetPassword(this.email);
      this.message = '✅ Se envió un correo para restablecer la contraseña (revisa la bandeja y spam).';
    } catch (e: any) {
      this.error = e?.message || 'Error al solicitar restablecimiento';
    } finally {
      this.loading = false;
    }
  }
}
