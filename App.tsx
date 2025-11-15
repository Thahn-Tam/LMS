import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import DashboardPage from './pages/DashboardPage';
import CoursesPage from './pages/CoursesPage';
import ProfilePage from './pages/ProfilePage';
import GradesPage from './pages/GradesPage';
import SettingsPage from './pages/SettingsPage';
import CourseDetailPage from './pages/CourseDetailPage';
import { Page } from './types';
import { USER, COURSES, GRADES } from './constants';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>(Page.OLD_BKEL);
  const [selectedCourseId, setSelectedCourseId] = useState<number | null>(null);

  const handleNavClick = useCallback((page: Page) => {
    // Reset selected course when navigating away from a course detail view
    if (page !== Page.COURSE_DETAIL) {
      setSelectedCourseId(null);
    }
    setActivePage(page);
    window.scrollTo(0, 0); // Scroll to top on page change
  }, []);

  const handleCourseClick = useCallback((courseId: number) => {
    setSelectedCourseId(courseId);
    setActivePage(Page.COURSE_DETAIL);
    window.scrollTo(0, 0);
  }, []);

  const renderPage = () => {
    switch (activePage) {
      case Page.HOME:
        return <HomePage />;
      case Page.DASHBOARD:
        return <DashboardPage user={USER} courses={COURSES} onCourseClick={handleCourseClick} />;
      case Page.MY_COURSES:
        return <CoursesPage title="Các khoá học của tôi (My Courses)" courses={COURSES.slice(0, 3)} showEnroll={false} onCourseClick={handleCourseClick} />;
      case Page.OLD_BKEL:
        // For demonstration, OLD_BKEL shows the homepage
        return <HomePage />;
      case Page.COURSES:
        return <CoursesPage title="Khóa học (Courses)" courses={COURSES} showEnroll={true} onCourseClick={handleCourseClick} />;
      case Page.PROFILE:
        return <ProfilePage user={USER} />;
      case Page.GRADES:
        return <GradesPage grades={GRADES} />;
      case Page.SETTINGS:
        return <SettingsPage />;
      case Page.COURSE_DETAIL: {
        const course = COURSES.find(c => c.id === selectedCourseId);
        if (course) {
          return <CourseDetailPage course={course} />;
        }
        // Fallback to dashboard if course not found
        return <DashboardPage user={USER} courses={COURSES} onCourseClick={handleCourseClick} />;
      }
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-800">
      <Header activePage={activePage} onNavClick={handleNavClick} user={USER} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
