import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MarkService {
  marks = signal<any[]>([]);

  addMark(entry: any) {
    this.marks.update(prev => [...prev, entry]);
  }
}
