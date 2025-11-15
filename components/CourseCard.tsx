import React from 'react';
import type { Course } from '../types';

interface CourseCardProps {
  course: Course;
  showEnrollButton: boolean;
  onClick: (courseId: number) => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, showEnrollButton, onClick }) => {
  const isClickable = !showEnrollButton;

  const handleCardClick = () => {
    if (isClickable) {
      onClick(course.id);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (isClickable && (e.key === 'Enter' || e.key === ' ')) {
      onClick(course.id);
    }
  };

  return (
    <div
      className={`bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-1 transition-all duration-300 flex flex-col ${isClickable ? 'cursor-pointer' : ''}`}
      onClick={handleCardClick}
      onKeyPress={handleKeyPress}
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : -1}
      aria-label={`View details for ${course.title}`}
    >
      <img src={course.imageUrl} alt={course.title} className="w-full h-40 object-cover" />
      <div className="p-4 flex flex-col flex-grow">
        <p className="text-sm text-gray-500 mb-1">{course.instructor}</p>
        <h3 className="text-lg font-semibold text-gray-800 mb-2 flex-grow">{course.title}</h3>
        {!showEnrollButton && (
          <div className="w-full mt-auto">
            <div className="w-full bg-gray-200 rounded-full h-2.5 mb-1">
              <div
                className="bg-blue-500 h-2.5 rounded-full"
                style={{ width: `${course.progress}%` }}
              ></div>
            </div>
            <p className="text-xs text-right text-gray-600">{course.progress}% Hoàn thành</p>
          </div>
        )}
        {showEnrollButton && (
          <button 
            onClick={(e) => {
              e.stopPropagation(); // Prevent card click from firing
              alert(`Đang xử lý đăng ký khóa học: ${course.title}`);
            }}
            className="mt-4 w-full bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300"
          >
            Đăng ký (Enroll)
          </button>
        )}
      </div>
    </div>
  );
};

export default CourseCard;
