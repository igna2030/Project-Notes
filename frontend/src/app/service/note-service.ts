import { inject, Injectable } from '@angular/core';
import { Note } from '../interface/note';
import { Category } from '../interface/category';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class NoteService {
  private url= "http://localhost:3000/notes"
  http = inject(HttpClient)
   getAllActiveNotes():Observable<Note[]>
   {
    return this.http.get<Note[]>(this.url);
   }
   getAllArchivedNotes():Observable<Note[]>
   {
    return this.http.get<Note[]>(this.url+"/archived")
   }
   getNoteByID(id:number):Observable<Note>
   {
    return this.http.get<Note>(this.url+"/"+id)
   }
   deleteNote(id:number):Observable<void>
   {
    return this.http.delete<void>(this.url+"/"+id)
   }
   postNote(note:Partial<Note>):Observable<Note>
   {
    return this.http.post<Note>(this.url,note);
   }
   patchNote(id:number,note:Partial<Note>):Observable<Note>
   {
    return this.http.patch<Note>(this.url+"/"+id,note);

   }
}
