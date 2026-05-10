import { Component, Input } from '@angular/core';
import { Course } from '../../../../domain/models/course.model';

@Component({
  selector: 'app-course-card',
  standalone: true,
  imports: [],
  templateUrl: './course-card.html',
  styleUrl: './course-card.css',
})
export class CourseCard {

  @Input({required: true}) course!: Course;

}
