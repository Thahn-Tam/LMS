
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <div className="mb-4 md:mb-0">
            <h3 className="text-xl font-bold">BK eLearning</h3>
            <p className="text-gray-400">Hệ thống học tập trực tuyến</p>
          </div>
          <div className="flex space-x-4 mb-4 md:mb-0">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Trang chủ</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Khóa học</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Hỗ trợ</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Liên hệ</a>
          </div>
          <div className="flex space-x-4">
            {/* Replace with actual social icons */}
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22.46,6C21.69,6.35 20.86,6.58 20,6.69C20.88,6.16 21.56,5.32 21.88,4.31C21.05,4.81 20.13,5.16 19.16,5.36C18.37,4.5 17.26,4 16,4C13.65,4 11.73,5.92 11.73,8.29C11.73,8.63 11.77,8.96 11.84,9.27C8.28,9.09 5.11,7.38 3,4.79C2.63,5.42 2.42,6.16 2.42,6.94C2.42,8.43 3.17,9.75 4.33,10.5C3.62,10.5 2.96,10.3 2.38,10C2.38,10 2.38,10 2.38,10.03C2.38,12.11 3.86,13.85 5.82,14.24C5.46,14.34 5.08,14.39 4.69,14.39C4.42,14.39 4.15,14.36 3.89,14.31C4.43,16 6,17.26 7.89,17.29C6.43,18.45 4.58,19.13 2.56,19.13C2.22,19.13 1.88,19.11 1.54,19.07C3.44,20.29 5.7,21 8.12,21C16,21 20.33,14.46 20.33,8.79C20.33,8.6 20.33,8.42 20.32,8.23C21.16,7.63 21.88,6.87 22.46,6Z" /></svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12,2A10,10 0 0,0 2,12C2,16.42 4.87,20.17 9,21.5C9.08,21.5 9.17,21.42 9.17,21.33V19.34C8.5,19.5 8.17,19.17 8,18.83C7.92,18.58 7.5,18.5 7.25,18.33C6.83,18.08 6.5,17.83 6.75,17.58C7,17.33 7.33,17.5 7.5,17.75C8,18.08 8.17,18.5 8.42,18.67C8.67,18.83 9,18.75 9.17,18.58V18.25C8.5,18.08 8.08,17.67 7.75,17.08C7.42,16.5 7,15.58 7.25,14.92C7.5,14.25 8.08,13.92 8.5,13.75C8.58,13.58 8.67,13.33 8.67,13C8.67,12.58 8.5,12.25 8.25,12C8.5,11.92 8.67,11.58 8.67,11.25C8.67,10.75 8.5,10.42 8.17,10.08C8.25,9.83 8.5,9.25 8.5,8.75C8.5,8.5 8.42,8.08 8.33,7.92C8.33,7.92 8.58,7.83 9.17,8.17C9.75,8.5 10.42,8.5 11.25,8.5C12.08,8.5 12.75,8.5 13.33,8.17C13.92,7.83 14.17,7.92 14.17,7.92C14.08,8.08 14,8.5 14,8.75C14,9.25 14.25,9.83 14.33,10.08C14,10.42 13.83,10.75 13.83,11.25C13.83,11.58 14,11.92 14.25,12C14,12.25 13.83,12.58 13.83,13C13.83,13.33 13.92,13.58 14,13.75C14.42,13.92 15,14.25 15.25,14.92C15.5,15.58 15.08,16.5 14.75,17.08C14.42,17.67 14,18.08 13.5,18.25V18.58C13.5,18.75 13.83,18.83 14.08,18.67C14.33,18.5 14.5,18.08 15,17.75C15.17,17.5 15.5,17.33 15.75,17.58C16,17.83 15.67,18.08 15.25,18.33C15,18.5 14.58,18.58 14.5,18.83C14.33,19.17 14,19.5 13.5,19.34V21.33C13.5,21.42 13.58,21.5 13.67,21.5C17.87,20.17 20.75,16.42 20.75,12A10,10 0 0,0 12,2Z" /></svg>
            </a>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} BKeL. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
