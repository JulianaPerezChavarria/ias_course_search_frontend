import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CourseFormComponent } from "./presentation/admin/courses/course-form/course-form.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CourseFormComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ias_course_search_frontend');
}
