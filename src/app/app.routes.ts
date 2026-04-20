import { Routes } from '@angular/router';
import { TeacherComponent } from './teacher/teacher';
import { StudentComponent } from './student/student';

export const routes: Routes = [
  { path: 'teacher', component: TeacherComponent },
  { path: 'student', component: StudentComponent },
  { path: '', redirectTo: 'teacher', pathMatch: 'full' } // Default to teacher
];
