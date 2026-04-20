import { Component, inject } from '@angular/core';
import { MarkService } from '../mark.service';

@Component({
  selector: 'app-student',
  standalone: true,
  templateUrl: './student.html',
  styleUrl: './student.css'
})
export class StudentComponent {
  private markService = inject(MarkService);

  // This is a getter
  get students() {
    return this.markService.marks();
  }
}
