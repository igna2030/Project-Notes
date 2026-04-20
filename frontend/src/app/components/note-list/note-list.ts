import { Component, inject, OnInit } from '@angular/core';
import { Note } from '../../interface/note';
import { NoteService } from '../../service/note-service';
import { CommonModule } from '@angular/common';
import { NoteForm } from '../note-form/note-form';
import { CdkDragDrop, DragDropModule, moveItemInArray } from '@angular/cdk/drag-drop';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faPen, faTrash, faArchive, faBoxOpen, faThumbTack, faTag, faTags } from '@fortawesome/free-solid-svg-icons';
import { CategoriesService } from '../../service/categories-service';
import { Category } from '../../interface/category';

@Component({
  selector: 'app-note-list',
  imports: [CommonModule, NoteForm, DragDropModule, FontAwesomeModule],
  templateUrl: './note-list.html',
  styleUrl: './note-list.css',
})
export class NoteList implements OnInit {
  noteService = inject(NoteService);
  categoryService = inject(CategoriesService)
  Notes: Note[] = [];
  showingArchived = false;
  note: Partial<Note> = {
    title: '',
    content: '',
    categories: []
  }
  showForm = false;
  isEditing = false;
  selectedNote: Partial<Note> = {
    title: '',
    content: '',
    categories: []
  };
  faEdit = faPen;
  faDelete = faTrash;
  faArchive = faArchive;
  faUnarchive = faBoxOpen;
  fathumbtack = faThumbTack;
  fatag = faTag;
  fatags = faTags;
  allCategories: Category[] = [];
  NotesFiltered: Note[] = [];
  categorySelected: number | null = null;

  ngOnInit() {
    this.loadNotes()
  }

loadNotes() {
  const obs = this.showingArchived 
    ? this.noteService.getAllArchivedNotes() 
    : this.noteService.getAllActiveNotes();

  obs.subscribe({
    next: (value) => {
      this.Notes = value;
      this.filterBy(this.categorySelected);
      if (this.allCategories.length === 0) {
        this.categoryService.getCategories().subscribe(data => this.allCategories = data);
      }
    },
    error: (err) => console.error('Error while loading notes:', err)
  });
}
  toggleView(archived: boolean) {
    this.showingArchived = archived;
    this.Notes = [];
    this.loadNotes();
  }

  archiveNote(note: Note) {
    this.noteService.patchNote(note.id, { is_archived: !note.is_archived })
      .subscribe({
        next: () => {
          this.Notes = this.Notes.filter(n => n.id !== note.id);
          this.loadNotes();
        },
        error: (err) => console.error('Error while archiving notes:', err)
      });
  }

  deleteNote(id: number) {
    if (confirm('¿Are you sure to delete this note?')) {
      this.noteService.deleteNote(id).subscribe(() => this.loadNotes());
    }
  }

  openCreate() {
    this.selectedNote = { title: '', content: '', categories: [] };
    this.isEditing = false;
    this.showForm = true;
  }

  openEdit(note: Note) {
    this.selectedNote = { ...note };
    this.isEditing = true;
    this.showForm = true;
  }

  onSaved() {
    this.showForm = false;
    this.loadNotes();
  }

  drop(event: CdkDragDrop<Note[]>) {
    moveItemInArray(this.Notes, event.previousIndex, event.currentIndex);
  }

  createGlobalCategory(name: string) {
    if (!name.trim()) return;

    this.categoryService.postCategory(name).subscribe({
      next: (newCat) => {
        this.allCategories.push(newCat);
        console.log('Global categoy created:', newCat);
      },
      error: (err) => console.error('Error while creating category:', err)
    });
  }

  onFilterChange(event: any) {
    const value = event.target.value;

    const categoryId = value === 'null' ? null : Number(value);
    this.filterBy(categoryId);
  }

  filterBy(categoryId: number | null) {
    this.categorySelected = categoryId;

    if (categoryId === null) {
      this.NotesFiltered = [...this.Notes];
    } else {
      this.NotesFiltered = this.Notes.filter(note =>
        note.categories?.some(cat => cat.id === categoryId)
      );
    }
  }

  /* onResizeEnd(event: any, note: Note) {
   const element = event.target;
   const newWidth = element.offsetWidth;
   const newHeight = element.offsetHeight;
 
   if (newWidth !== note.width || newHeight !== note.height) {
     this.noteService.patchNote(note.id, { 
       width: newWidth, 
       height: newHeight 
     }).subscribe();
   }
 }*/
}
