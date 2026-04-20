import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NoteList } from "./components/note-list/note-list";

@Component({
  selector: 'app-root',
  imports: [NoteList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');
}
