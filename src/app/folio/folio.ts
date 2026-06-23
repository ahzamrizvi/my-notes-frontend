import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Note, Notes } from '../services/notes';

@Component({
  selector: 'app-folio',
  imports: [FormsModule],
  templateUrl: './folio.html',
  styleUrl: './folio.scss',
})
export class Folio implements OnInit {
  newTitle = '';
  newContent = '';

  private readonly notesService = inject(Notes);
  notes = signal<Note[]>([]);

  ngOnInit() {
    this.notesService.getNotes().subscribe({
      next: (data) => {
        this.notes.set(data);
        console.log('notes', data);
      },
      error: (error) => console.error(error),
    });
  }

  addFolio() {
    if (!this.newTitle.trim() || !this.newContent.trim()) {
      return;
    }
    const note = {
      title: this.newTitle,
      content: this.newContent,
    };

    this.notesService.createNote(note).subscribe({
      next: (createdNote) => {
        this.notes.update((notes) => [...notes, createdNote]);
        this.newTitle = '';
        this.newContent = '';
      },
      error: (error) => console.error(error),
    });
  }

  deleteFolio(id: number) {
    this.notesService.deleteNote(id).subscribe({
      next: () => this.notes.update((notes) => notes.filter((note) => note.id !== id)),
      error: (error) => console.error(error),
    });
  }
}
