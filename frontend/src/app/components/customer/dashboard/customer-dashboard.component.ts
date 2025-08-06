import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-customer-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule
  ],
  template: `
    <div class="dashboard-container">
      <mat-toolbar color="primary">
        <span>Customer Dashboard</span>
        <span class="spacer"></span>
        <button mat-icon-button [matMenuTriggerFor]="userMenu">
          <mat-icon>account_circle</mat-icon>
        </button>
        <mat-menu #userMenu="matMenu">
          <button mat-menu-item routerLink="/customer/profile">
            <mat-icon>person</mat-icon>
            <span>Profile</span>
          </button>
          <button mat-menu-item (click)="logout()">
            <mat-icon>logout</mat-icon>
            <span>Logout</span>
          </button>
        </mat-menu>
      </mat-toolbar>

      <div class="welcome-section">
        <h2>Welcome, {{ currentUser?.customerName }}!</h2>
        <p>Customer ID: {{ currentUser?.uniqueId || currentUser?.id }}</p>
      </div>

      <div class="menu-grid">
        <mat-card class="menu-card" routerLink="/customer/booking">
          <mat-card-content>
            <mat-icon>add_shopping_cart</mat-icon>
            <h3>Booking Service</h3>
            <p>Create a new booking</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="menu-card" routerLink="/customer/tracking">
          <mat-card-content>
            <mat-icon>track_changes</mat-icon>
            <h3>Tracking</h3>
            <p>Track your packages</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="menu-card" routerLink="/customer/previous-bookings">
          <mat-card-content>
            <mat-icon>history</mat-icon>
            <h3>Previous Bookings</h3>
            <p>View booking history</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="menu-card" routerLink="/customer/feedback">
          <mat-card-content>
            <mat-icon>feedback</mat-icon>
            <h3>Add Feedback</h3>
            <p>Provide feedback for delivered packages</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="menu-card" routerLink="/customer/cancel-booking">
          <mat-card-content>
            <mat-icon>cancel</mat-icon>
            <h3>Cancel Booking</h3>
            <p>Cancel your bookings</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="menu-card" routerLink="/customer/contact-support">
          <mat-card-content>
            <mat-icon>support_agent</mat-icon>
            <h3>Contact Support</h3>
            <p>Get help and support</p>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }

    .spacer {
      flex: 1 1 auto;
    }

    .welcome-section {
      text-align: center;
      padding: 40px 20px;
      color: white;
    }

    .welcome-section h2 {
      margin: 0 0 10px 0;
      font-size: 2.5rem;
      font-weight: 300;
    }

    .welcome-section p {
      margin: 0;
      font-size: 1.2rem;
      opacity: 0.9;
    }

    .menu-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
      padding: 20px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .menu-card {
      cursor: pointer;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
    }

    .menu-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
    }

    .menu-card mat-card-content {
      text-align: center;
      padding: 30px 20px;
    }

    .menu-card mat-icon {
      font-size: 3rem;
      width: 3rem;
      height: 3rem;
      color: #1976d2;
      margin-bottom: 20px;
    }

    .menu-card h3 {
      margin: 0 0 10px 0;
      color: #333;
      font-size: 1.5rem;
    }

    .menu-card p {
      margin: 0;
      color: #666;
      font-size: 1rem;
    }
  `]
})
export class CustomerDashboardComponent implements OnInit {
  currentUser: any = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUserByRole('CUSTOMER');
    if (!this.currentUser || !this.authService.isCustomerAuthenticated()) {
      this.router.navigate(['/login']);
    }
  }

  logout() {
    this.authService.logoutByRole('CUSTOMER');
    this.router.navigate(['/login']);
  }
}