import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router'; // Add this line

@Component({
  selector: 'app-root',
  standalone: true,
  // Removed Teacher/Student from here because Router handles them now
  imports: [CommonModule, RouterOutlet, RouterLink], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'Mark Calculator';
}
