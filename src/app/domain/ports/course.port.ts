import { Observable } from "rxjs";
import { Course, CreateCourseDto, UpdateCourseDto} from "../models/course.model";

export abstract class CoursePort {
  abstract getCourses(): Observable<Course[]>;
  abstract getCourseById(id: number): Observable<Course>;
  abstract createCourse(dto: CreateCourseDto, image?: File): Observable<Course>;
  abstract updateCourse(id: number, dto: UpdateCourseDto, image?: File): Observable<Course>;
  abstract deleteCourse(id: number): Observable<void>;
}