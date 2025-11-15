import type { User, Course, Slide, Grade } from './types';
import { Page } from './types';

export const USER: User = {
  name: 'Nguyễn Văn An',
  avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
  studentId: 'B1801234',
  email: 'an.nv.b1801234@hcmut.edu.vn',
  major: 'Khoa học Máy tính',
  bio: 'Sinh viên năm 3, đam mê Trí tuệ Nhân tạo và phát triển web. Thích tham gia các cuộc thi lập trình và các hoạt động ngoại khóa.',
};

export const NAV_LINKS = [
  { id: 1, title: Page.HOME },
  { id: 2, title: Page.DASHBOARD },
  { id: 3, title: Page.MY_COURSES },
  { id: 4, title: Page.OLD_BKEL },
  { id: 5, title: Page.COURSES },
];

export const USER_DROPDOWN_LINKS = [
    { title: 'Hồ sơ (Profile)', page: Page.PROFILE },
    { title: 'Điểm số (Grades)', page: Page.GRADES },
    { title: 'Cài đặt (Settings)', page: Page.SETTINGS },
];

export const SLIDES: Slide[] = [
  {
    id: 1,
    imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Thông tin Hoạt động Sinh viên (Info. Student Affairs)',
    description: 'Cập nhật các thông tin mới nhất về hoạt động sinh viên, các câu lạc bộ và sự kiện trong trường.',
    buttonText: 'Xem (View)',
    buttonLink: '#',
  },
  {
    id: 2,
    imageUrl: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=2106&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Thư viện số (Digital Library)',
    description: 'Truy cập hàng ngàn tài liệu học tập, sách điện tử và các bài báo khoa học.',
    buttonText: 'Khám phá (Explore)',
    buttonLink: '#',
  },
  {
    id: 3,
    imageUrl: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Đăng ký Khóa học Mới (New Course Enrollment)',
    description: 'Hệ thống đăng ký khóa học cho học kỳ mới đã mở. Hãy đăng ký ngay!',
    buttonText: 'Đăng ký (Enroll)',
    buttonLink: '#',
  },
];

export const COURSES: Course[] = [
  {
    id: 1,
    title: 'Nhập môn Trí tuệ Nhân tạo',
    instructor: 'GS. TS. Hoàng Kiếm',
    imageUrl: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    progress: 75,
    category: 'Khoa học Máy tính',
    description: 'Khóa học này cung cấp kiến thức nền tảng về Trí tuệ nhân tạo, bao gồm các thuật toán tìm kiếm, logic, học máy và các ứng dụng thực tế.',
    syllabus: [
        { week: 1, topic: 'Giới thiệu về AI', description: 'Lịch sử, định nghĩa và các lĩnh vực chính của AI.' },
        { week: 2, topic: 'Các tác tử thông minh', description: 'Khái niệm về tác tử, môi trường và các loại tác tử.' },
        { week: 3, topic: 'Giải quyết vấn đề bằng tìm kiếm', description: 'Các thuật toán tìm kiếm không thông tin (BFS, DFS).' },
    ],
    assignments: [
        { id: 1, title: 'Bài tập 1: Cài đặt thuật toán BFS', dueDate: '2023-10-15', submitted: true },
        { id: 2, title: 'Bài tập 2: Thuật toán A*', dueDate: '2023-10-30', submitted: false },
        { id: 3, title: 'Báo cáo giữa kỳ', dueDate: '2023-11-15', submitted: false },
    ]
  },
  {
    id: 2,
    title: 'Cấu trúc Dữ liệu và Giải thuật',
    instructor: 'PGS. TS. Trần Văn ABC',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    progress: 50,
    category: 'Khoa học Máy tính',
    description: 'Nghiên cứu các cấu trúc dữ liệu cơ bản như danh sách liên kết, cây, đồ thị và các thuật toán sắp xếp, tìm kiếm hiệu quả.',
    syllabus: [
        { week: 1, topic: 'Độ phức tạp thuật toán', description: 'Phân tích và đánh giá hiệu năng của thuật toán.' },
        { week: 2, topic: 'Danh sách, Ngăn xếp, Hàng đợi', description: 'Các cấu trúc dữ liệu tuyến tính.' },
    ],
    assignments: [
        { id: 1, title: 'Bài tập cài đặt danh sách liên kết', dueDate: '2023-10-10', submitted: true },
    ]
  },
  {
    id: 3,
    title: 'Kỹ thuật Lập trình',
    instructor: 'TS. Nguyễn Thị XYZ',
    imageUrl: 'https://images.unsplash.com/photo-1605379399642-870262d3d051?q=80&w=2106&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    progress: 100,
    category: 'Khoa học Máy tính',
    description: 'Trang bị các kỹ năng lập trình cơ bản và nâng cao, tập trung vào ngôn ngữ C++ và các phương pháp giải quyết vấn đề.',
    syllabus: [],
    assignments: []
  },
  {
    id: 4,
    title: 'Quản trị Dự án Phần mềm',
    instructor: 'ThS. Lê Văn Luyện',
    imageUrl: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    progress: 20,
    category: 'Công nghệ Phần mềm',
    description: 'Tìm hiểu các quy trình, phương pháp và công cụ để quản lý một dự án phần mềm thành công từ lúc bắt đầu đến khi kết thúc.',
    syllabus: [],
    assignments: []
  },
  {
    id: 5,
    title: 'Mạng máy tính nâng cao',
    instructor: 'GS. TS. Võ Tấn Hùng',
    imageUrl: 'https://images.unsplash.com/photo-1563861826109-35343521319c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    progress: 0,
    category: 'Mạng và Viễn thông',
    description: 'Đi sâu vào các giao thức định tuyến, bảo mật mạng, và các công nghệ mạng không dây tiên tiến.',
    syllabus: [],
    assignments: []
  },
  {
    id: 6,
    title: 'An toàn và Bảo mật thông tin',
    instructor: 'TS. Bùi Trọng Tín',
    imageUrl: 'https://images.unsplash.com/photo-1544214224-41369527f717?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    progress: 0,
    category: 'An ninh Mạng',
    description: 'Cung cấp kiến thức về các mối đe dọa an ninh mạng, mật mã học, và các biện pháp phòng chống tấn công.',
    syllabus: [],
    assignments: []
  }
];

export const GRADES: Grade[] = [
    { courseId: 1, courseTitle: 'Nhập môn Trí tuệ Nhân tạo', midterm: 8.5, final: 9.0, overall: 8.8 },
    { courseId: 2, courseTitle: 'Cấu trúc Dữ liệu và Giải thuật', midterm: 7.0, final: 8.0, overall: 7.6 },
    { courseId: 3, courseTitle: 'Kỹ thuật Lập trình', midterm: 9.5, final: 9.5, overall: 9.5 },
    { courseId: 4, courseTitle: 'Quản trị Dự án Phần mềm', midterm: null, final: null, overall: 0 },
];
