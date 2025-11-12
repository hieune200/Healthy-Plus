import React from 'react';

export function IconWrapper({children, size=16, className=''}){
  return (
    <span className={className} style={{width:size, height:size, display:'inline-flex', alignItems:'center', justifyContent:'center'}} aria-hidden>
      {children}
    </span>
  );
}

export const PhoneIcon = ({size=16}) => (
  <IconWrapper size={size}>
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92V21a1 1 0 0 1-1.11 1A19 19 0 0 1 3 4.11 1 1 0 0 1 4 3h4.09a1 1 0 0 1 1 .75c.12.67.34 1.32.65 1.92a1 1 0 0 1-.23 1.03L8.91 8.91a16 16 0 0 0 6.18 6.18l1.11-1.11a1 1 0 0 1 1.03-.23c.6.31 1.25.53 1.92.65a1 1 0 0 1 .75 1V22"/></svg>
  </IconWrapper>
);

export const MailIcon = ({size=16}) => (
  <IconWrapper size={size}>
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="16" rx="2" ry="2"/><polyline points="22,6 12,13 2,6"/></svg>
  </IconWrapper>
);

export const LanguageIcon = ({size=16}) => (
  <IconWrapper size={size}>
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10"/><path d="M22 12a10 10 0 0 0-10-10"/></svg>
  </IconWrapper>
);

export const ClockIcon = ({size=16}) => (
  <IconWrapper size={size}>
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
  </IconWrapper>
);

export const UserIcon = ({size=16}) => (
  <IconWrapper size={size}>
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
  </IconWrapper>
);

export const DocIcon = ({size=16}) => (
  <IconWrapper size={size}>
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
  </IconWrapper>
);

export const ArrowRightIcon = ({size=16}) => (
  <IconWrapper size={size}>
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
  </IconWrapper>
);

export const StarIcon = ({size=16, filled=false}) => (
  <IconWrapper size={size}>
    <svg width={size} height={size} viewBox="0 0 24 24" fill={filled? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M12 .587l3.668 7.431L23.4 9.75l-5.6 5.462L19.335 24 12 19.897 4.665 24l1.535-8.788L.6 9.75l7.732-1.732z"/></svg>
  </IconWrapper>
);

export const SearchIcon = ({size=16, className=''}) => (
  <IconWrapper size={size} className={className}>
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/>
      <line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
  </IconWrapper>
);

const Icons = { PhoneIcon, MailIcon, LanguageIcon, ClockIcon, UserIcon, DocIcon, StarIcon, SearchIcon };
export default Icons;
