import React, { useState } from 'react';
import type { Course } from '../types';
import BookOpenIcon from '../components/icons/BookOpenIcon';
import ClipboardCheckIcon from '../components/icons/ClipboardCheckIcon';

interface CourseDetailPageProps {
  course: Course;
}

type Tab = 'description' | 'syllabus' | 'assignments';

const CourseDetailPage: React.FC<CourseDetailPageProps> = ({ course }) => {
    const [activeTab, setActiveTab] = useState<Tab>('description');

  return (
    <div>
        {/* Course Header */}
        <div className="bg-gray-700 text-white">
            <div className="container mx-auto p-8">
                <p className="text-lg text-gray-300">{course.category}</p>
                <h1 className="text-4xl font-bold mt-2">{course.title}</h1>
                <p className="text-xl text-gray-200 mt-2">Giảng viên: {course.instructor}</p>
            </div>
        </div>

        <div className="container mx-auto p-4 md:p-8">
            <div className="bg-white rounded-lg shadow-md">
                {/* Tabs */}
                <div className="border-b border-gray-200">
                    <nav className="-mb-px flex space-x-6 px-6" aria-label="Tabs">
                        <button onClick={() => setActiveTab('description')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'description' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                            Mô tả
                        </button>
                        <button onClick={() => setActiveTab('syllabus')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'syllabus' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                            Đề cương
                        </button>
                        <button onClick={() => setActiveTab('assignments')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'assignments' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                            Bài tập
                        </button>
                    </nav>
                </div>

                {/* Tab Content */}
                <div className="p-6">
                    {activeTab === 'description' && (
                        <div>
                            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Mô tả khóa học</h2>
                            <p className="text-gray-600 leading-relaxed">{course.description}</p>
                        </div>
                    )}
                    {activeTab === 'syllabus' && (
                        <div>
                            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Đề cương chi tiết</h2>
                            <div className="space-y-6">
                                {course.syllabus.length > 0 ? course.syllabus.map(item => (
                                    <div key={item.week} className="flex gap-4">
                                        <div className="flex-shrink-0 flex flex-col items-center justify-center bg-blue-500 text-white w-16 h-16 rounded-lg">
                                            <span className="font-bold text-xl">{item.week}</span>
                                            <span className="text-xs">Tuần</span>
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-semibold text-gray-700">{item.topic}</h3>
                                            <p className="text-gray-600">{item.description}</p>
                                        </div>
                                    </div>
                                )) : <p className="text-gray-500">Chưa có đề cương cho khóa học này.</p>}
                            </div>
                        </div>
                    )}
                    {activeTab === 'assignments' && (
                        <div>
                            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Danh sách bài tập</h2>
                             <div className="space-y-4">
                                {course.assignments.length > 0 ? course.assignments.map(item => (
                                    <div key={item.id} className="border rounded-lg p-4 flex justify-between items-center">
                                       <div className='flex items-center gap-4'>
                                            <div className={`p-2 rounded-full ${item.submitted ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'}`}>
                                                {item.submitted ? <ClipboardCheckIcon className="h-6 w-6"/> : <BookOpenIcon className="h-6 w-6"/>}
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-gray-700">{item.title}</h3>
                                                <p className="text-sm text-gray-500">Hạn nộp: {item.dueDate}</p>
                                            </div>
                                       </div>
                                       <span className={`px-3 py-1 text-xs font-semibold rounded-full ${item.submitted ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                           {item.submitted ? 'Đã nộp' : 'Chưa nộp'}
                                       </span>
                                    </div>
                                )) : <p className="text-gray-500">Chưa có bài tập nào.</p>}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    </div>
  );
};

export default CourseDetailPage;
