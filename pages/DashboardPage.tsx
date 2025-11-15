import React from 'react';
import type { User, Course } from '../types';
import CourseCard from '../components/CourseCard';

interface DashboardPageProps {
  user: User;
  courses: Course[];
  onCourseClick: (courseId: number) => void;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ user, courses, onCourseClick }) => {
  const inProgressCourses = courses.filter(c => c.progress > 0 && c.progress < 100);

  return (
    <div className="container mx-auto p-4 md:p-8">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Bảng Điều khiển (Dashboard)</h1>
      <p className="text-lg text-gray-600 mb-8">Chào mừng trở lại, {user.name}!</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content: Courses in Progress */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">Các khóa học đang diễn ra</h2>
          {inProgressCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {inProgressCourses.map(course => (
                <CourseCard key={course.id} course={course} showEnrollButton={false} onClick={onCourseClick} />
              ))}
            </div>
          ) : (
             <div className="bg-white p-8 rounded-lg shadow-md text-center text-gray-500">
                <p>Bạn chưa có khóa học nào đang diễn ra.</p>
             </div>
          )}
        </div>

        {/* Sidebar: Announcements & Deadlines */}
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">Thông báo</h2>
            <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
              <div className="border-l-4 border-blue-500 pl-4">
                  <h3 className="font-semibold">Bảo trì hệ thống</h3>
                  <p className="text-sm text-gray-600">Hệ thống sẽ bảo trì vào 23:00 ngày 30/12.</p>
              </div>
              <div className="border-l-4 border-green-500 pl-4">
                  <h3 className="font-semibold">Học kỳ mới bắt đầu</h3>
                  <p className="text-sm text-gray-600">Chúc các bạn sinh viên một học kỳ mới thành công!</p>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">Thời hạn sắp tới</h2>
            <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
              <div className="border-l-4 border-red-500 pl-4">
                  <h3 className="font-semibold">Nộp bài tập lớn AI</h3>
                  <p className="text-sm text-gray-600">Hạn chót: 23:59 ngày 25/12</p>
              </div>
               <div className="border-l-4 border-yellow-500 pl-4">
                  <h3 className="font-semibold">Báo cáo giữa kỳ Cấu trúc dữ liệu</h3>
                  <p className="text-sm text-gray-600">Hạn chót: 23:59 ngày 28/12</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
