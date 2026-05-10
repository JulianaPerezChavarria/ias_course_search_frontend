import { Component } from '@angular/core';
import {Course} from '../../../../domain/models/course.model';
import { CourseCard } from '../../components/course-card/course-card';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CourseCard],
  templateUrl: './landing.html',
  styleUrl: './landing.css',
})
export class Landing {

  courses: Course[] = [
    {
      id: 1,
      title: 'JavaScript Fundamentals',
      description: 'Learn the basics of JavaScript programming.',
      imageUrl: 'https://framerusercontent.com/images/NkBV9LH3B6GZtgu9bbaLl0nIU.png?width=240&height=135',
      courseUrl: 'https://www.udemy.com/course/javascript-fundamentals/learn/lecture/29247270?start=0',
      categoryId: 1,
      categoryName: "Programming",
      createdAt: '',
      updatedAt: ''
    }
  ];

}
