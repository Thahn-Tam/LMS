import React, { useState, useRef, useEffect } from 'react';
import type { User } from '../types';
import { Page } from '../types';
import { NAV_LINKS, USER_DROPDOWN_LINKS } from '../constants';
import LogoIcon from './icons/LogoIcon';
import BellIcon from './icons/BellIcon';
import ChatIcon from './icons/ChatIcon';
import ChevronDownIcon from './icons/ChevronDownIcon';

interface HeaderProps {
  activePage: Page;
  onNavClick: (page: Page) => void;
  user: User;
}

const Header: React.FC<HeaderProps> = ({ activePage, onNavClick, user }) => {
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [messagesOpen, setMessagesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const userDropdownRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target as Node)) {
        setUserDropdownOpen(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setNotificationsOpen(false);
      }
      if (messagesRef.current && !messagesRef.current.contains(event.target as Node)) {
        setMessagesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="bg-[#3b82f6] text-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <a href="#" className="flex items-center space-x-2" onClick={(e) => { e.preventDefault(); onNavClick(Page.HOME); }}>
              <LogoIcon className="h-8 w-8 text-white" />
              <span className="hidden md:block font-bold text-xl">BKeL</span>
            </a>
          </div>

          <nav className="hidden md:flex items-center space-x-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href="#"
                onClick={(e) => { e.preventDefault(); onNavClick(link.title); }}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  activePage === link.title
                    ? 'bg-[#2563eb] text-white'
                    : 'text-white hover:bg-[#2563eb]/80'
                }`}
              >
                {link.title}
              </a>
            ))}
          </nav>

          <div className="flex items-center space-x-2 sm:space-x-4">
            <div className="relative" ref={notificationsRef}>
              <button onClick={() => setNotificationsOpen(!notificationsOpen)} className="p-2 rounded-full hover:bg-[#2563eb]/80 transition-colors">
                <BellIcon className="h-6 w-6" />
              </button>
              {notificationsOpen && (
                 <div className="absolute right-0 mt-2 w-80 bg-white rounded-md shadow-lg z-50 text-gray-800 border">
                    <div className="p-3 font-semibold border-b">Thông báo</div>
                    <div className="py-1 max-h-80 overflow-y-auto">
                        <a href="#" className="block px-3 py-2 text-sm hover:bg-gray-100 transition-colors">
                            <p className="font-medium text-gray-800">Điểm giữa kỳ đã có</p>
                            <p className="text-xs text-gray-500">Điểm môn "Nhập môn AI" của bạn đã được cập nhật.</p>
                        </a>
                        <a href="#" className="block px-3 py-2 text-sm hover:bg-gray-100 transition-colors">
                            <p className="font-medium text-gray-800">Bài tập sắp hết hạn</p>
                            <p className="text-xs text-gray-500">Bài tập Cấu trúc dữ liệu sẽ hết hạn vào ngày mai.</p>
                        </a>
                    </div>
                 </div>
              )}
            </div>
            
            <div className="relative" ref={messagesRef}>
                <button onClick={() => setMessagesOpen(!messagesOpen)} className="relative p-2 rounded-full hover:bg-[#2563eb]/80 transition-colors">
                <ChatIcon className="h-6 w-6" />
                <span className="absolute top-1 right-1 flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 text-xs items-center justify-center">1</span>
                </span>
                </button>
                {messagesOpen && (
                    <div className="absolute right-0 mt-2 w-80 bg-white rounded-md shadow-lg z-50 text-gray-800 border">
                        <div className="p-3 font-semibold border-b">Tin nhắn</div>
                        <div className="py-1 max-h-80 overflow-y-auto">
                            <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm hover:bg-gray-100 transition-colors">
                                <img src="https://i.pravatar.cc/150?u=a042581f4e29026704e" alt="Avatar" className="h-8 w-8 rounded-full"/>
                                <div>
                                    <p className="font-medium text-gray-800">GS. TS. Hoàng Kiếm</p>
                                    <p className="text-xs text-gray-500 truncate">Chào em, nhớ nộp bài tập đúng hạn nhé...</p>
                                </div>
                            </a>
                        </div>
                    </div>
                )}
            </div>

            <div className="relative" ref={userDropdownRef}>
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center space-x-1 p-1 rounded-full hover:bg-[#2563eb]/80 transition-colors"
              >
                <img src={user.avatarUrl} alt={user.name} className="h-8 w-8 rounded-full border-2 border-white/50" />
                <ChevronDownIcon className="h-4 w-4" />
              </button>
              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 text-gray-800">
                  <div className="px-4 py-2 border-b">
                    <p className="font-semibold">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.studentId}</p>
                  </div>
                   {USER_DROPDOWN_LINKS.map(link => (
                    <a key={link.title} href="#" onClick={(e) => {
                        e.preventDefault();
                        onNavClick(link.page);
                        setUserDropdownOpen(false);
                    }} className="block px-4 py-2 text-sm hover:bg-gray-100">{link.title}</a>
                   ))}
                  <div className="border-t my-1"></div>
                  <a href="#" onClick={(e) => { e.preventDefault(); onNavClick(Page.HOME); setUserDropdownOpen(false);}} className="block px-4 py-2 text-sm text-red-600 hover:bg-gray-100">Đăng xuất (Logout)</a>
                </div>
              )}
            </div>
          </div>
          
          <div className="md:hidden flex items-center">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 rounded-md text-white hover:bg-[#2563eb]/80">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                  </svg>
              </button>
          </div>
        </div>
        {isMobileMenuOpen && (
             <nav className="md:hidden py-2">
             {NAV_LINKS.map((link) => (
               <a
                 key={link.id}
                 href="#"
                 onClick={(e) => {
                   e.preventDefault();
                   onNavClick(link.title);
                   setIsMobileMenuOpen(false);
                 }}
                 className={`block px-4 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                   activePage === link.title
                     ? 'bg-[#2563eb] text-white'
                     : 'text-white hover:bg-[#2563eb]/80'
                 }`}
               >
                 {link.title}
               </a>
             ))}
           </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
