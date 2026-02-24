import React from 'react';

export const Logo = ({ className = "h-10 w-auto" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 30H80M50 30V80" stroke="currentColor" strokeWidth="8" strokeLinecap="round"/>
    <path d="M50 40C70 40 80 50 80 60C80 70 70 80 50 80" stroke="currentColor" strokeWidth="8" strokeLinecap="round"/>
    <circle cx="20" cy="30" r="4" fill="#2DD4BF" />
    <circle cx="80" cy="30" r="4" fill="#2DD4BF" />
    <circle cx="50" cy="80" r="4" fill="#A855F7" />
    <circle cx="80" cy="60" r="4" fill="#A855F7" />
  </svg>
);