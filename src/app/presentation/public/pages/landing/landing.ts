import { Component } from '@angular/core';
import {Course} from '../../../../domain/models/course.model';
import { Category } from '../../../../domain/models/category.model';
import { CourseCard } from '../../components/course-card/course-card';


@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CourseCard],
  templateUrl: './landing.html',
  styleUrl: './landing.css',
})
export class Landing {


  categories: Category[] = [
    { id: 1, name: "Programming", slug: "programming" },
    { id: 2, name: "Design", slug: "design" },
    { id: 3, name: "Cloud", slug: "cloud" },
    { id: 4, name: "Testing", slug: "testing" },
  ];

  selectedCategory: string = 'all';

  courses: Course[] = [
    {
      id: 1,
      title: 'JavaScript',
      description: 'Learn the basics of JavaScript programming.',
      imageUrl: 'https://framerusercontent.com/images/NkBV9LH3B6GZtgu9bbaLl0nIU.png?width=240&height=135',
      courseUrl: 'https://www.udemy.com/course/javascript-fundamentals/learn/lecture/29247270?start=0',
      categoryId: 1,
      categoryName: "Programming",
      createdAt: '',
      updatedAt: ''
    },
    {
      id: 2,
      title: 'Learn Python',
      description: 'Learn the basics of python programming.',
      imageUrl: 'https://img-c.udemycdn.com/course/240x135/2297910_788e_2.jpg',
      courseUrl: 'https://www.udemy.com/course/aprende-el-lenguaje-de-programacion-python3-practicando/learn/lecture/29247270?start=0',
      categoryId: 1,
      categoryName: "Programming",
      createdAt: '',
      updatedAt: ''
    },
    {
      id: 3,
      title: 'HTML/CSS',
      description: 'Learn the basics of HTML and CSS design.',
      imageUrl: 'https://framerusercontent.com/images/vmGz74oElJTyoIkCNBRvu3vvQ.png?width=240&height=135',
      courseUrl: 'https://www.udemy.com/course/aprende-el-lenguaje-de-programacion-python3-practicando/learn/lecture/29247270?start=0',
      categoryId: 2,
      categoryName: "Design",
      createdAt: '',
      updatedAt: ''
    },
    {
      id: 4,
      title: 'Docker',
      description: 'Learn the basics of Docker containerization.',
      imageUrl: 'https://framerusercontent.com/images/UhXw96vVsvDhIMEIbTeOKMXsKQ.png?width=240&height=135',
      courseUrl: 'https://www.udemy.com/course/aprende-el-lenguaje-de-programacion-python3-practicando/learn/lecture/29247270?start=0',
      categoryId: 3,
      categoryName: "Cloud",
      createdAt: '',
      updatedAt: ''
    },
    {
      id: 5,
      title: 'Cloud',
      description: 'Learn the basics of cloud computing.',
      imageUrl: 'https://framerusercontent.com/images/CJCt0VvdzvlSLJRGKGgFCHSReA.png?width=240&height=135',
      courseUrl: 'https://www.udemy.com/course/aprende-el-lenguaje-de-programacion-python3-practicando/learn/lecture/29247270?start=0',
      categoryId: 3,
      categoryName: "Cloud",
      createdAt: '',
      updatedAt: ''
    },
    {
      id: 6,
      title: 'Testing',
      description: 'Learn the basics of software testing.',
      imageUrl: 'https://framerusercontent.com/images/NkBV9LH3B6GZtgu9bbaLl0nIU.png?width=240&height=135',
      courseUrl: 'https://www.udemy.com/course/aprende-el-lenguaje-de-programacion-python3-practicando/learn/lecture/29247270?start=0',
      categoryId: 4,
      categoryName: "Testing",
      createdAt: '',
      updatedAt: ''
    }
  ];

  filteredCourses: Course[] = this.courses;

  filterByCategory(categoryName: string): void  {
    this.selectedCategory = categoryName;

    if (categoryName === 'all') {
      this.filteredCourses = this.courses;
      return;
  }

  this.filteredCourses = this.courses.filter(course => course.categoryName === categoryName);
   }

  // this
}
