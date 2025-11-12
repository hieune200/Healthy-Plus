import React from 'react';

export const JCIGoldSeal = ({ size = 120 }) => (
  <svg width={size} height={size} viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#FFD700' }} />
        <stop offset="100%" style={{ stopColor: '#DAA520' }} />
      </linearGradient>
      <filter id="shadow">
        <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.3" />
      </filter>
    </defs>
    <circle cx="60" cy="60" r="55" fill="url(#goldGradient)" filter="url(#shadow)" />
    <circle cx="60" cy="60" r="50" fill="none" stroke="#B8860B" strokeWidth="1.5" />
    <circle cx="60" cy="60" r="45" fill="none" stroke="#B8860B" strokeWidth="0.5" />
    <path d="M60 20 L65 35 L80 35 L68 45 L73 60 L60 50 L47 60 L52 45 L40 35 L55 35 Z" fill="#B8860B" />
    <text x="60" y="75" textAnchor="middle" fontFamily="Arial" fontSize="12" fontWeight="bold" fill="#B8860B">JCI</text>
    <text x="60" y="90" textAnchor="middle" fontFamily="Arial" fontSize="8" fill="#B8860B">Gold Seal of Approval®</text>
  </svg>
);

export default JCIGoldSeal;