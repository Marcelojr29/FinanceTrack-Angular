import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, of } from 'rxjs';
import { Category, DEFAULT_CATEGORIES } from '../models/category.model';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private apiUrl = 'http://localhost:7000/categories';

  constructor(private http: HttpClient) { }

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(this.apiUrl).pipe(
      map(categories => categories.length ? categories : DEFAULT_CATEGORIES)
    );
  }

  getCategoryById(id: number): Observable<Category | undefined> {
    return this.http.get<Category>(`${this.apiUrl}/${id}`);
  }

  getCategoriesByType(type: 'income' | 'expense'): Observable<Category[]> {
    return this.getCategories().pipe(
      map(categories => categories.filter(c => c.type === type))
    );
  }

  updateCategoryBudget(id: number, budget: number): Observable<Category> {
    return this.http.patch<Category>(`${this.apiUrl}/${id}`, { budget });
  }
}
