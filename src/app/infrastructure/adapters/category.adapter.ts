import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { enviroment } from "../../../enviroments/enviroment";
import { CategoryPort } from "../../domain/ports/category.port";
import { Category, CreateCategoryDto, UpdateCategoryDto } from "../../domain/models/category.model";

@Injectable({providedIn: 'root'})
export class CategoryAdapter implements CategoryPort {
    private readonly baseUrl = `${enviroment.apiUrl}/categories`;

    constructor(private http: HttpClient) {}

    getCategories(): Observable<Category[]> {
        return this.http.get<Category[]>(this.baseUrl);
    }

    getCategoryById(id: number): Observable<Category> {
        return this.http.get<Category>(`${this.baseUrl}/${id}`);
    }

    createCategory(dto: CreateCategoryDto): Observable<Category> {
        return this.http.post<Category>(this.baseUrl, dto);
    }

    updateCategory(id: number, dto: UpdateCategoryDto): Observable<Category> {
        return this.http.put<Category>(`${this.baseUrl}/${id}`, dto);
    }

    deleteCategory(id: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/${id}`);
    }
}