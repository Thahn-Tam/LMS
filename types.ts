export enum Page {
  HOME = 'Trang chủ',
  DASHBOARD = 'Bảng Điều khiển',
  MY_COURSES = 'Các khoá học của tôi',
  OLD_BKEL = 'BKeL Cũ',
  COURSES = 'Khóa học',
  PROFILE = 'Hồ sơ',
  GRADES = 'Điểm số',
  SETTINGS = 'Cài đặt',
  COURSE_DETAIL = 'Chi tiết Khóa học',
}

export interface User {
  name: string;
  avatarUrl: string;
  studentId: string;
  email: string;
  major: string;
  bio: string;
}

export interface CourseSyllabus {
    week: number;
    topic: string;
    description: string;
}

export interface CourseAssignment {
    id: number;
    title: string;
    dueDate: string;
    submitted: boolean;
}

export interface Course {
  id: number;
  title: string;
  instructor: string;
  imageUrl: string;
  progress: number;
  category: string;
  description: string;
  syllabus: CourseSyllabus[];
  assignments: CourseAssignment[];
}

export interface Grade {
    courseId: number;
    courseTitle: string;
    midterm: number | null;
    final: number | null;
    overall: number;
}


export interface Slide {
  id: number;
  imageUrl: string;
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
}
