import { Injectable } from "@angular/core";
import { Course } from "../../domain/models/course.model";

@Injectable({
  providedIn: 'root'
})

export class CourseMapper {
    toDomain(raw: any): Course {
        return {
            id: raw.id,
            title: raw.title,
            description: raw.description,
            imageUrl: raw.imageUrl ?? raw.image_url ?? '',
            courseUrl: raw.courseUrl ?? raw.course_url ?? '',
            categoryId: raw.categoryId ?? raw.category_id,
            categoryName: raw.categoryName ?? raw.category_name ?? '',
            createdAt: raw.createdAt ?? raw.created_at,
            updatedAt: raw.updatedAt ?? raw.updated_at,
        };
    }
}