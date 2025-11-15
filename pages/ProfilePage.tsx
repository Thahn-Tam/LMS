import React from 'react';
import type { User } from '../types';
import PencilIcon from '../components/icons/PencilIcon';

interface ProfilePageProps {
  user: User;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ user }) => {
  return (
    <div className="bg-gray-100 min-h-full">
        <div className="container mx-auto p-4 md:p-8">
            <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                    <div className="w-40 h-40 relative">
                        <img src={user.avatarUrl} alt={user.name} className="w-40 h-40 rounded-full border-4 border-blue-500 object-cover shadow-md" />
                        <button className="absolute bottom-2 right-2 bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-full transition-colors">
                           <PencilIcon className="h-5 w-5"/>
                        </button>
                    </div>
                    <div className="text-center md:text-left flex-grow">
                        <h1 className="text-4xl font-bold text-gray-800">{user.name}</h1>
                        <p className="text-lg text-blue-600 font-semibold">{user.major}</p>
                        <p className="text-md text-gray-500 mt-1">{user.studentId}</p>
                        <div className="mt-4">
                          <p className="text-gray-700 max-w-2xl">{user.bio}</p>
                        </div>
                    </div>
                     <button className="bg-blue-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-600 transition-colors self-center md:self-start">
                        Chỉnh sửa Hồ sơ
                    </button>
                </div>

                <div className="mt-12 border-t pt-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Thông tin chi tiết</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                        <div className="flex flex-col">
                            <span className="text-sm font-semibold text-gray-500">Họ và tên</span>
                            <span className="text-lg text-gray-800">{user.name}</span>
                        </div>
                         <div className="flex flex-col">
                            <span className="text-sm font-semibold text-gray-500">Mã số sinh viên</span>
                            <span className="text-lg text-gray-800">{user.studentId}</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm font-semibold text-gray-500">Email</span>
                            <span className="text-lg text-gray-800">{user.email}</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm font-semibold text-gray-500">Chuyên ngành</span>
                            <span className="text-lg text-gray-800">{user.major}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default ProfilePage;
