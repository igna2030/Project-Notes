import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Note } from '../../interface/note';
import { NoteService } from '../../service/note-service';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faTag } from '@fortawesome/free-solid-svg-icons';
import { CategoriesService } from '../../service/categories-service';
import { Category } from '../../interface/category';
@Component({
  selector: 'app-note-form',
  imports: [CommonModule, FormsModule, FontAwesomeModule],
  templateUrl: './note-form.html',
  styleUrl: './note-form.css',
})
export class NoteForm implements OnInit {
  private noteService = inject(NoteService);

  @Input() note: Partial<Note> = { title: '', content: '', categories: [] };
  @Input() isEdit: boolean = false;
  @Output() saved = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();
  fatag = faTag;
  selectedNote: any;
  categoryService = inject(CategoriesService);
  allCategories: Category[] = [];

  ngOnInit() {
    this.loadCategories();
    this.selectedNote = this.note;
    if (!this.note.categories) {
      this.note.categories = [];
    }
  }

  saveNote() {
    const { id, date_created, ...updateData } = this.note as any;

    if (this.isEdit && id) {
      this.noteService.patchNote(id, updateData).subscribe({
        next: () => this.saved.emit(),
        error: (err) => console.error('Error while updating:', err)
      });
    } else {
      this.noteService.postNote(this.note as Note).subscribe(() => this.saved.emit());
    }
  }

  onCategoryInput(event: any) {
    const value = event.target.value;
    this.selectedNote.categories = value.split(',')
      .map((name: string) => ({ name: name.trim() }))
      .filter((cat: any) => cat.name.length > 0);
  }

  addCategory(name: string) {
    if (!name) return;
    this.categoryService.postCategory(name).subscribe(newCat => {
      this.allCategories.push(newCat);
      this.toggleCategory(newCat);
    });
  }

  loadCategories() {
    this.categoryService.getCategories().subscribe(cats => this.allCategories = cats);
  }


  toggleCategory(cat: Category) {
    const index = this.note.categories!.findIndex((c: Category) => c.id === cat.id);
    if (index > -1) {
      this.note.categories!.splice(index, 1);
    } else {
      this.note.categories!.push(cat);
    }
  }

  isCategorySelected(cat: Category): boolean {
    return !!this.note.categories?.some((c: Category) => c.id === cat.id);
  }

  addQuickCategory(name: string) {
    const trimmedName = name.trim();
    if (!trimmedName) return;

    this.categoryService.postCategory(trimmedName).subscribe({
      next: (newCat) => {
        this.allCategories.push(newCat);
        this.toggleCategory(newCat);
        console.log('New note and category created');
      },
      error: (err) => console.error('Error while creating the category:', err)
    });
  }
}
