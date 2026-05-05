import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { map } from "rxjs";
import { enviroment } from "../../../enviroments/enviroment";
import { CoursePort } from "../../domain/ports/course.port";
import { Course, CreateCourseDto, UpdateCourseDto } from "../../domain/models/course.model";
import { CourseMapper } from "../mappers/course.mapper";

@Injectable({providedIn: 'root'})
export class CourseAdapter implements CoursePort {
    private readonly baseUrl = `${enviroment.apiUrl}/courses`;

    constructor(private http: HttpClient, private mapper: CourseMapper) {}

    getCourses(): Observable<Course[]> {
        return this.http.get<any[]>(this.baseUrl).pipe(
            map(response => response.map(item => this.mapper.toDomain(item)))
        );
    }

    getCourseById(id: number): Observable<Course> {
        return this.http.get<any>(`${this.baseUrl}/${id}`).pipe(
            map(response => this.mapper.toDomain(response))
        );
    }

    createCourse(dto: CreateCourseDto, image?: File): Observable<Course> {
        const formData = this.buildFormData(dto, image);
        return this.http.post<any>(this.baseUrl, formData).pipe(
            map(response => this.mapper.toDomain(response))
        );
    }

    updateCourse(id: number, dto: UpdateCourseDto, image?: File): Observable<Course> {
        const formData = this.buildFormData(dto, image);
        return this.http.put<any>(`${this.baseUrl}/${id}`, formData).pipe(
            map(response => this.mapper.toDomain(response))
        );
    }

    deleteCourse(id: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/${id}`);
    }

    private buildFormData(dto: Partial<CreateCourseDto>, image?: File): FormData {
        const formData = new FormData();
        Object.entries(dto).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                formData.append(key, value.toString());
            }
        });
        if (image) {
            formData.append('image', image);
        }
        return formData;
    }
}
