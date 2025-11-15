import React from 'react';

const ClipboardCheckIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 00-7.5 0" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6v3.75m0 0a3.75 3.75 0 10-7.5 0M12 21a8.967 8.967 0 006.364-2.636" />
    </svg>
);

export default ClipboardCheckIcon;
