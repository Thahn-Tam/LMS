import React, { useState, useMemo } from 'react';
import type { Course } from '../types';
import CourseCard from '../components/CourseCard';

interface CoursesPageProps {
  title: string;
  courses: Course[];
  showEnroll: boolean;
  onCourseClick: (courseId: number) => void;
}

const CoursesPage: React.FC<CoursesPageProps> = ({ title, courses, showEnroll, onCourseClick }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = useMemo(() => ['All', ...new Set(courses.map(c => c.category))], [courses]);

    const filteredCourses = useMemo(() => {
        return courses.filter(course => {
            const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) || course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    }, [courses, searchTerm, selectedCategory]);


  return (
    <div className="container mx-auto p-4 md:p-8">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">{title}</h1>

      <div className="bg-white p-4 rounded-lg shadow-md mb-8 flex flex-col md:flex-row gap-4 items-center">
        <input 
            type="text"
            placeholder="Tìm kiếm khóa học..."
            className="w-full md:w-1/2 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
        />
        <select
            className="w-full md:w-1/2 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
        >
            {categories.map(category => (
                <option key={category} value={category}>{category}</option>
            ))}
        </select>
      </div>
      
      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filteredCourses.map(course => (
            <CourseCard key={course.id} course={course} showEnrollButton={showEnroll} onClick={onCourseClick} />
            ))}
        </div>
      ) : (
        <div className="text-center py-16">
            <p className="text-gray-500 text-lg">Không tìm thấy khóa học nào phù hợp.</p>
        </div>
      )}
    </div>
  );
};

export default CoursesPage;
