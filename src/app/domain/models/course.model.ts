export interface Course {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  courseUrl: string;
  categoryId: number;
  categoryName?: string;
  createdAt: string; 
  updatedAt: string; 
  
}

export interface CreateCourseDto {
  title: string;
  description: string;
  imageUrl: string;
  courseUrl: string;
  categoryId: number;
}

export interface UpdateCourseDto extends Partial<CreateCourseDto> {}