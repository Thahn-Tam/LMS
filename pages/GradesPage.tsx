import React, { useMemo } from 'react';
import type { Grade } from '../types';

interface GradesPageProps {
  grades: Grade[];
}

const GradesPage: React.FC<GradesPageProps> = ({ grades }) => {
  const gpa = useMemo(() => {
    const gradedCourses = grades.filter(g => g.overall > 0);
    if (gradedCourses.length === 0) return 'N/A';
    const totalPoints = gradedCourses.reduce((acc, g) => acc + (g.overall / 10) * 4, 0); // Convert to 4.0 scale
    const gpaValue = totalPoints / gradedCourses.length;
    return gpaValue.toFixed(2);
  }, [grades]);

  const getGradeColor = (grade: number | null) => {
    if (grade === null) return 'text-gray-500';
    if (grade >= 8.5) return 'text-green-600 font-semibold';
    if (grade >= 7.0) return 'text-blue-600 font-semibold';
    if (grade >= 5.0) return 'text-yellow-600';
    return 'text-red-600 font-semibold';
  };
  
  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">Điểm số (Grades)</h1>
        <div className="text-right">
            <span className="text-lg font-semibold text-gray-600">GPA (Hệ 4): </span>
            <span className="text-2xl font-bold text-blue-600">{gpa}</span>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-100">
              <tr>
                <th scope="col" className="px-6 py-3">
                  Tên khóa học
                </th>
                <th scope="col" className="px-6 py-3 text-center">
                  Giữa kỳ
                </th>
                <th scope="col" className="px-6 py-3 text-center">
                  Cuối kỳ
                </th>
                <th scope="col" className="px-6 py-3 text-center">
                  Tổng kết (Hệ 10)
                </th>
              </tr>
            </thead>
            <tbody>
              {grades.map((grade) => (
                <tr key={grade.courseId} className="bg-white border-b hover:bg-gray-50">
                  <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                    {grade.courseTitle}
                  </th>
                  <td className={`px-6 py-4 text-center ${getGradeColor(grade.midterm)}`}>
                    {grade.midterm ?? 'N/A'}
                  </td>
                  <td className={`px-6 py-4 text-center ${getGradeColor(grade.final)}`}>
                    {grade.final ?? 'N/A'}
                  </td>
                  <td className={`px-6 py-4 text-center text-lg ${getGradeColor(grade.overall)}`}>
                    {grade.overall > 0 ? grade.overall.toFixed(1) : 'N/A'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default GradesPage;
