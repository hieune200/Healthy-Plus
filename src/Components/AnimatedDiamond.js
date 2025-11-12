import React, { useRef, useEffect } from 'react';
import '../Styles/AnimatedDiamond.css';
import img from '../Assets/diamond-doctors.png';

// Decorative animated diamond image with hover tilt + mouse parallax
export default function AnimatedDiamond({ className = '', alt = 'Team of doctors' }){
  const rootRef = useRef(null);

  useEffect(()=>{
    const el = rootRef.current;
    if(!el) return;
    const imgLayer = el.querySelector('.ad-img');

    function onMove(e){
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width; // 0..1
      const y = (e.clientY - rect.top) / rect.height; // 0..1
      const rx = (y - 0.5) * 6; // tilt degrees
      const ry = (x - 0.5) * -6;
      el.style.setProperty('--rx', rx.toFixed(2) + 'deg');
      el.style.setProperty('--ry', ry.toFixed(2) + 'deg');
      // parallax on inner image and frame
      imgLayer.style.transform = `translate3d(${(x-0.5)*6}px, ${(y-0.5)*6}px, 0) rotate(calc(var(--ry) * -1))`;
    }
    function onLeave(){
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
      imgLayer.style.transform = '';
    }

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    el.addEventListener('pointercancel', onLeave);

    return ()=>{
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      el.removeEventListener('pointercancel', onLeave);
    }
  },[]);

  return (
    <div className={`animated-diamond-root ${className}`} ref={rootRef} aria-hidden="false">
      <div className="ad-frame" aria-hidden="true" />
      <div className="ad-frame ad-frame-2" aria-hidden="true" />
      <div className="ad-inner">
        <img src={img} className="ad-img" alt={alt} />
      </div>
    </div>
  );
}
