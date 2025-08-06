import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-officer-tracking',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="officer-tracking-container">
      <h2>Officer Tracking</h2>
      <p>Officer tracking functionality will be implemented here.</p>
    </div>
  `,
  styles: [`
    .officer-tracking-container {
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }
  `]
})
export class TrackingComponent {} 