import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MarkService } from '../mark.service';

@Component({
  selector: 'app-teacher',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './teacher.html',
  styleUrl: './teacher.css'
})
export class TeacherComponent {
  private markService = inject(MarkService);

  name = ''; m1 = 0; m2 = 0; m3 = 0;

  submitMarks() {
    const total = this.m1 + this.m2 + this.m3;
    const average = (total / 3).toFixed(2); // Calculate average to 2 decimal places
    const grade = Number(average) >= 80 ? 'A' : Number(average) >= 60 ? 'B' : 'F';
    
    // Pass ALL data to the service
    this.markService.addMark({ 
      name: this.name, 
      math: this.m1, 
      science: this.m2, 
      english: this.m3, 
      total: total, 
      average: average, 
      grade: grade 
    });

    alert('Marks added for ' + this.name);
    
    // Reset form
    this.name = ''; this.m1 = 0; this.m2 = 0; this.m3 = 0;
  }
}
