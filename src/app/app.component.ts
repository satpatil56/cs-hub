import { Component } from '@angular/core';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
 public appPages = [
    { title: 'My Dashboard', url: '/dashboard', icon: 'mail' },
    { title: 'View My Bills', url: '/view-my-bills', icon: 'mail' },
    { title: 'Manage Notice', url: '/manage-notice', icon: 'paper-plane' },
    { title: 'Manage Amenity', url: '/manage-amenity', icon: 'heart' },
    { title: 'Reports', url: '/reports', icon: 'archive' },
    { title: 'Logout', url: '/login', icon: 'log-out' },
  ];
  constructor() {}
}
