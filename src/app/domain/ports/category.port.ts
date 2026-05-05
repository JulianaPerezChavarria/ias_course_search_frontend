import { Observable } from "rxjs";
import { Category, CreateCategoryDto, UpdateCategoryDto } from "../models/category.model";

export abstract class CategoryPort {
  abstract getCategories(): Observable<Category[]>;
  abstract getCategoryById(id: number): Observable<Category>;
  abstract createCategory(dto: CreateCategoryDto): Observable<Category>;
  abstract updateCategory(id: number, dto: UpdateCategoryDto): Observable<Category>;
  abstract deleteCategory(id: number): Observable<void>;
}