import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-officer-booking',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="officer-booking-container">
      <h2>Officer Booking</h2>
      <p>Officer booking functionality will be implemented here.</p>
    </div>
  `,
  styles: [`
    .officer-booking-container {
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }
  `]
})
export class BookingComponent {}