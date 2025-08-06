import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatToolbarModule
  ],
  template: `
    <!-- Navigation Toolbar -->
    <mat-toolbar class="navbar">
      <div class="navbar-brand">
        <mat-icon class="brand-icon">local_shipping</mat-icon>
        <span class="brand-text">Courier Service</span>
      </div>
      
      <span class="spacer"></span>
      
      <div class="navbar-links">
        <button mat-button (click)="scrollToFeatures()">Features</button>
        <button mat-button (click)="scrollToServices()">Services</button>
        <button mat-button (click)="scrollToContact()">Contact</button>
        <button mat-button (click)="navigateToLogin()" class="login-btn">Login</button>
        <button mat-raised-button color="accent" (click)="navigateToRegister()" class="register-btn">Register</button>
      </div>
    </mat-toolbar>

    <div class="landing-container">
      <!-- Hero Section -->
      <div class="hero-section">
        <div class="hero-content">
          <div class="hero-text">
            <h1>Fast & Reliable<br>Courier Services</h1>
            <p>Experience seamless parcel delivery with our state-of-the-art courier management system. 
               Track your packages in real-time and enjoy hassle-free shipping.</p>
            <div class="hero-buttons">
              <button mat-raised-button color="primary" size="large" (click)="navigateToRegister()">
                Get Started
              </button>
              <button mat-stroked-button color="primary" size="large" (click)="scrollToFeatures()">
                Learn More
              </button>
            </div>
          </div>
          <div class="hero-image">
            <mat-icon class="hero-icon">local_shipping</mat-icon>
          </div>
        </div>
      </div>

      <!-- Features Section -->
      <div class="features-section" id="features">
        <h2>Why Choose Our Courier Service?</h2>
        <div class="features-grid">
          <mat-card class="feature-card">
            <mat-card-content>
              <mat-icon class="feature-icon">track_changes</mat-icon>
              <h3>Real-time Tracking</h3>
              <p>Track your parcels in real-time with our advanced tracking system.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-content>
              <mat-icon class="feature-icon">security</mat-icon>
              <h3>Secure Delivery</h3>
              <p>Your packages are handled with utmost care and security.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-content>
              <mat-icon class="feature-icon">schedule</mat-icon>
              <h3>Flexible Scheduling</h3>
              <p>Choose your preferred pickup and delivery times.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-content>
              <mat-icon class="feature-icon">support_agent</mat-icon>
              <h3>24/7 Support</h3>
              <p>Our customer support team is available 24/7.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-content>
              <mat-icon class="feature-icon">payments</mat-icon>
              <h3>Easy Payments</h3>
              <p>Multiple payment options available for your convenience.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-content>
              <mat-icon class="feature-icon">speed</mat-icon>
              <h3>Fast Delivery</h3>
              <p>Express delivery options for quick package delivery.</p>
            </mat-card-content>
          </mat-card>
        </div>
      </div>

      <!-- Services Section -->
      <div class="services-section" id="services">
        <h2>Our Services</h2>
        <div class="services-grid">
          <mat-card class="service-card">
            <mat-card-header>
              <mat-card-title>Standard Delivery</mat-card-title>
              <mat-card-subtitle>3-5 Business Days</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <p>Reliable standard delivery service for your regular shipping needs.</p>
              <ul>
                <li>Package tracking</li>
                <li>Delivery confirmation</li>
                <li>Customer support</li>
              </ul>
            </mat-card-content>
          </mat-card>

          <mat-card class="service-card">
            <mat-card-header>
              <mat-card-title>Express Delivery</mat-card-title>
              <mat-card-subtitle>1-2 Business Days</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <p>Fast express delivery for urgent shipments.</p>
              <ul>
                <li>Priority handling</li>
                <li>Real-time tracking</li>
                <li>Guaranteed delivery</li>
              </ul>
            </mat-card-content>
          </mat-card>

          <mat-card class="service-card">
            <mat-card-header>
              <mat-card-title>Same Day Delivery</mat-card-title>
              <mat-card-subtitle>Same Day</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <p>Ultra-fast same day delivery for critical shipments.</p>
              <ul>
                <li>Premium service</li>
                <li>Dedicated courier</li>
                <li>Live tracking</li>
              </ul>
            </mat-card-content>
          </mat-card>
        </div>
      </div>

      <!-- Contact Section -->
      <div class="contact-section" id="contact">
        <h2>Contact Us</h2>
        <div class="contact-info">
          <div class="contact-item">
            <mat-icon>phone</mat-icon>
            <div>
              <h4>Phone</h4>
              <p>+91 98765 43210</p>
            </div>
          </div>
          <div class="contact-item">
            <mat-icon>email</mat-icon>
            <div>
              <h4>Email</h4>
              <p>{{ supportEmail }}</p>
            </div>
          </div>
          <div class="contact-item">
            <mat-icon>location_on</mat-icon>
            <div>
              <h4>Address</h4>
              <p>123 Courier Street, Delivery City, DC 12345</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="footer">
        <div class="footer-content">
          <div class="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a (click)="navigateToLogin()">Login</a></li>
              <li><a (click)="navigateToRegister()">Register</a></li>
              <li><a (click)="scrollToFeatures()">Services</a></li>
            </ul>
          </div>
          <div class="footer-section">
            <h3>Services</h3>
            <ul>
              <li>Standard Delivery</li>
              <li>Express Delivery</li>
              <li>Same Day Delivery</li>
            </ul>
          </div>
          <div class="footer-section">
            <h3>Contact</h3>
            <ul>
              <li>Phone: +91 98765 43210</li>
              <li>Email: {{ supportEmail }}</li>
              <li>Address: 123 Courier Street</li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2024 Courier Service Management System. All rights reserved.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* Navigation Toolbar */
    .navbar {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      padding: 0 20px;
      height: 60px;
    }

    .navbar-brand {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .brand-icon {
      color: #1976d2;
      font-size: 1.8em;
      width: 1.8em;
      height: 1.8em;
    }

    .brand-text {
      font-size: 1.3em;
      font-weight: bold;
      color: #1976d2;
    }

    .spacer {
      flex: 1 1 auto;
    }

    .navbar-links {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .navbar-links button {
      margin-left: 4px;
      font-size: 0.9em;
    }

    .login-btn {
      color: #1976d2;
    }

    .register-btn {
      background-color: #1976d2;
      color: white;
    }

    /* Main Container */
    .landing-container {
      margin-top: 60px;
    }

    /* Hero Section - Compact */
    .hero-section {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 60px 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      min-height: 60vh;
    }

    .hero-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      max-width: 1000px;
      width: 100%;
      gap: 40px;
    }

    .hero-text {
      flex: 1;
      max-width: 500px;
    }

    .hero-text h1 {
      font-size: 2.8em;
      font-weight: 700;
      margin-bottom: 20px;
      line-height: 1.2;
    }

    .hero-text p {
      font-size: 1.1em;
      margin-bottom: 30px;
      opacity: 0.95;
      line-height: 1.5;
    }

    .hero-buttons {
      display: flex;
      gap: 15px;
    }

    .hero-buttons button {
      padding: 10px 25px;
      font-size: 1em;
      border-radius: 6px;
    }

    .hero-image {
      flex: 1;
      display: flex;
      justify-content: center;
      align-items: center;
      max-width: 400px;
    }

    .hero-icon {
      font-size: 12em;
      width: 12em;
      height: 12em;
      opacity: 0.2;
    }

    /* Features Section - Compact */
    .features-section {
      padding: 50px 20px;
      background-color: #f5f5f5;
    }

    .features-section h2 {
      text-align: center;
      font-size: 2.2em;
      margin-bottom: 40px;
      color: #333;
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 20px;
      max-width: 1000px;
      margin: 0 auto;
    }

    .feature-card {
      text-align: center;
      padding: 25px;
      transition: transform 0.3s;
      border-radius: 8px;
      box-shadow: 0 3px 10px rgba(0,0,0,0.1);
    }

    .feature-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 6px 20px rgba(0,0,0,0.15);
    }

    .feature-icon {
      font-size: 2.5em;
      width: 2.5em;
      height: 2.5em;
      color: #1976d2;
      margin-bottom: 15px;
    }

    .feature-card h3 {
      font-size: 1.3em;
      margin-bottom: 10px;
      color: #333;
    }

    .feature-card p {
      color: #666;
      line-height: 1.5;
      font-size: 0.95em;
    }

    /* Services Section - Compact */
    .services-section {
      padding: 50px 20px;
      background-color: white;
    }

    .services-section h2 {
      text-align: center;
      font-size: 2.2em;
      margin-bottom: 40px;
      color: #333;
    }

    .services-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 20px;
      max-width: 1000px;
      margin: 0 auto;
    }

    .service-card {
      padding: 25px;
      transition: transform 0.3s;
      border-radius: 8px;
      box-shadow: 0 3px 10px rgba(0,0,0,0.1);
    }

    .service-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 6px 20px rgba(0,0,0,0.15);
    }

    .service-card h3 {
      color: #1976d2;
      margin-bottom: 8px;
    }

    .service-card ul {
      list-style: none;
      padding: 0;
    }

    .service-card li {
      padding: 3px 0;
      color: #666;
      font-size: 0.9em;
    }

    .service-card li:before {
      content: "✓ ";
      color: #4caf50;
      font-weight: bold;
    }

    /* Contact Section - Compact */
    .contact-section {
      padding: 50px 20px;
      background-color: #f5f5f5;
    }

    .contact-section h2 {
      text-align: center;
      font-size: 2.2em;
      margin-bottom: 40px;
      color: #333;
    }

    .contact-info {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      max-width: 800px;
      margin: 0 auto;
    }

    .contact-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 20px;
      background-color: white;
      border-radius: 8px;
      box-shadow: 0 3px 10px rgba(0,0,0,0.1);
      transition: transform 0.3s;
    }

    .contact-item:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(0,0,0,0.15);
    }

    .contact-item mat-icon {
      font-size: 1.8em;
      width: 1.8em;
      height: 1.8em;
      color: #1976d2;
    }

    .contact-item h4 {
      margin: 0 0 5px 0;
      color: #333;
      font-size: 1.1em;
    }

    .contact-item p {
      margin: 0;
      color: #666;
      font-size: 0.9em;
    }

    /* Footer - Compact */
    .footer {
      background-color: #333;
      color: white;
      padding: 30px 20px 15px;
    }

    .footer-content {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 25px;
      max-width: 1000px;
      margin: 0 auto;
      margin-bottom: 25px;
    }

    .footer-section h3 {
      margin-bottom: 12px;
      color: #1976d2;
      font-size: 1.2em;
    }

    .footer-section ul {
      list-style: none;
      padding: 0;
    }

    .footer-section li {
      padding: 4px 0;
      color: #ccc;
      font-size: 0.9em;
    }

    .footer-section a {
      color: #ccc;
      text-decoration: none;
      cursor: pointer;
      transition: color 0.3s;
    }

    .footer-section a:hover {
      color: #1976d2;
    }

    .footer-bottom {
      text-align: center;
      padding-top: 15px;
      border-top: 1px solid #555;
      font-size: 0.9em;
    }

    /* Responsive Design */
    @media (max-width: 1024px) {
      .hero-content {
        flex-direction: column;
        text-align: center;
        gap: 30px;
      }

      .hero-text h1 {
        font-size: 2.5em;
      }

      .hero-icon {
        font-size: 8em;
        width: 8em;
        height: 8em;
      }
    }

    @media (max-width: 768px) {
      .navbar {
        padding: 0 10px;
      }

      .navbar-links {
        display: none;
      }

      .hero-section {
        padding: 40px 15px;
        min-height: 50vh;
      }

      .hero-text h1 {
        font-size: 2em;
      }

      .hero-text p {
        font-size: 1em;
      }

      .hero-buttons {
        flex-direction: column;
        align-items: center;
      }

      .features-section,
      .services-section,
      .contact-section {
        padding: 40px 15px;
      }

      .features-grid,
      .services-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 480px) {
      .hero-text h1 {
        font-size: 1.8em;
      }

      .hero-text p {
        font-size: 0.9em;
      }

      .hero-buttons button {
        width: 100%;
        max-width: 200px;
      }
    }
  `]
})
export class LandingComponent {
  supportEmail = 'support@courierservice.com';

  constructor(private router: Router) {}

  navigateToLogin() {
    this.router.navigate(['/login']);
  }

  navigateToRegister() {
    this.router.navigate(['/register']);
  }

  scrollToFeatures() {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  }

  scrollToServices() {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  }

  scrollToContact() {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }
} 