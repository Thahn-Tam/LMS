
import React from 'react';

const LogoIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" {...props}>
    <defs>
      <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#ffffff', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#e0e0e0', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <path d="M10 10 L10 90 L50 90 L50 50 L90 50 L90 10 Z" fill="url(#logoGradient)" />
    <text x="50" y="80" fontFamily="Arial, sans-serif" fontSize="20" fill="#3b82f6" textAnchor="middle" fontWeight="bold">BK</text>
  </svg>
);

export default LogoIcon;
