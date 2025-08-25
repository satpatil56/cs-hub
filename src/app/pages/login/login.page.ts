import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LoadingController } from '@ionic/angular';
import { AuthService } from 'src/app/services/auth-service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage implements OnInit {
  loginForm!: FormGroup;
  isPwd = false;
  isAlertOpen = false;
  errorMessage: string = "";
  alertButtons = ['Close'];

  constructor(private authService: AuthService, private router: Router, private loadingController: LoadingController) { }

  ngOnInit() {
    this.loginForm = new FormGroup({
      email: new FormControl('', Validators.required),
      password: new FormControl('', Validators.required),
    });
  }

  togglePwd() {
    this.isPwd = !this.isPwd;
  }

  async login() {
    if (this.loginForm.valid) {
      const credentials = {
        email: this.loginForm.value.email,
        password: this.loginForm.value.password
      };
      const loading = await this.loadingController.create({
        message: 'Please wait...',  // Customize the message
        duration: 2000,             // Optionally set duration
      });
      await loading.present();
      setTimeout(() => {
        loading.dismiss();
      }, 2000);
      this.authService.login(credentials).subscribe({
        next: (response) => {
          console.log('Login successful:', response);
          this.router.navigate(['dashboard']);
          // Handle success (e.g., store token, navigate)
        },
        error: (err) => {
          console.error('Login failed:', err);
          this.isAlertOpen = true;
          this.errorMessage = err.message;
          // Handle error (e.g., show alert)
        }
      });
    } else {
      console.log('Invalid Form')
    }

  }

  setOpen(alert: boolean) {
    this.isAlertOpen = alert;
  }

}
