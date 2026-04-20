import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Category } from '../interface/category';

@Injectable({
  providedIn: 'root',
})
export class CategoriesService {
  private url = "http://localhost:3000/categories"
  http = inject(HttpClient)

  getCategories():Observable<Category[]>
  {
    return this.http.get<Category[]>(this.url)
  }
  postCategory(name:string):Observable<Category>
  {
    return this.http.post<Category>(this.url,{name});
  }

}
