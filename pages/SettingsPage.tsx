import React, { useState } from 'react';

const SettingsPage: React.FC = () => {
    const [notifications, setNotifications] = useState({ email: true, push: false });
    const [language, setLanguage] = useState('vi');
    const [theme, setTheme] = useState('light');

    const handleNotificationChange = (type: 'email' | 'push') => {
        setNotifications(prev => ({ ...prev, [type]: !prev[type] }));
    };

    return (
        <div className="container mx-auto p-4 md:p-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">Cài đặt (Settings)</h1>

            <div className="space-y-12">
                {/* Notification Settings */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold text-gray-700 mb-4 border-b pb-2">Thông báo</h2>
                    <div className="space-y-4">
                        <label className="flex items-center justify-between cursor-pointer">
                            <span className="text-gray-600">Thông báo qua Email</span>
                            <div className="relative">
                                <input type="checkbox" className="sr-only" checked={notifications.email} onChange={() => handleNotificationChange('email')} />
                                <div className={`block w-14 h-8 rounded-full ${notifications.email ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
                                <div className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${notifications.email ? 'translate-x-full' : ''}`}></div>
                            </div>
                        </label>
                        <label className="flex items-center justify-between cursor-pointer">
                            <span className="text-gray-600">Thông báo đẩy (Push Notifications)</span>
                            <div className="relative">
                                <input type="checkbox" className="sr-only" checked={notifications.push} onChange={() => handleNotificationChange('push')} />
                                <div className={`block w-14 h-8 rounded-full ${notifications.push ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
                                <div className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${notifications.push ? 'translate-x-full' : ''}`}></div>
                            </div>
                        </label>
                    </div>
                </div>

                {/* Language and Theme Settings */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold text-gray-700 mb-4 border-b pb-2">Giao diện</h2>
                     <div className="space-y-4">
                        <div>
                            <label htmlFor="language" className="block text-gray-600 mb-2">Ngôn ngữ</label>
                            <select id="language" value={language} onChange={e => setLanguage(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition">
                                <option value="vi">Tiếng Việt</option>
                                <option value="en">English</option>
                            </select>
                        </div>
                         <div>
                            <span className="block text-gray-600 mb-2">Chủ đề</span>
                            <div className="flex space-x-4">
                                <label className="flex items-center space-x-2">
                                    <input type="radio" name="theme" value="light" checked={theme === 'light'} onChange={e => setTheme(e.target.value)} className="form-radio text-blue-500" />
                                    <span>Sáng (Light)</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                    <input type="radio" name="theme" value="dark" checked={theme === 'dark'} onChange={e => setTheme(e.target.value)} className="form-radio text-blue-500"/>
                                    <span>Tối (Dark)</span>
                                </label>
                            </div>
                        </div>
                     </div>
                </div>

                <div className="flex justify-end space-x-4">
                    <button className="bg-gray-200 text-gray-700 font-bold py-2 px-6 rounded-lg hover:bg-gray-300 transition-colors">
                        Hủy
                    </button>
                    <button className="bg-blue-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-600 transition-colors">
                        Lưu thay đổi
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;
