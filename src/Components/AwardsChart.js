import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import './../Styles/Achievements.css';

// Props: achievements = [{id, year, titleKey, ...}], yearsRange optional array of years
export default function AwardsChart({ achievements = [], yearsRange }){
  const { t } = useTranslation();
  const chartRef = useRef(null);
  const barRefs = useRef([]);
  const [animated, setAnimated] = useState(false);
  const [tooltip, setTooltip] = useState({ visible: false, x: 0, y: 0, year: null, items: [] });
  const [announce, setAnnounce] = useState('');

  // derive years array
  const years = (Array.isArray(yearsRange) && yearsRange.length > 0)
    ? yearsRange
    : (() => {
        const ys = achievements.map(a => a.year).filter(Boolean).sort((a,b)=>a-b);
        const min = ys[0] || new Date().getFullYear()-6;
        const max = ys[ys.length-1] || new Date().getFullYear();
        const arr = [];
        for(let y=min;y<=max;y++) arr.push(y);
        return arr;
      })();

  const counts = years.map(y => achievements.filter(a => a.year === y).length);
  const perYearItems = years.map(y => achievements.filter(a => a.year === y));
  const maxCount = Math.max(...counts, 1);

  useEffect(() => {
    const node = chartRef.current;
    if(!node) return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if(en.isIntersecting){
          setAnimated(true);
          obs.disconnect();
        }
      });
    }, { threshold: 0.12 });
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  // build sparkline path
  const points = years.map((y, idx) => {
    const cx = 30 + idx*60;
    const count = counts[idx];
    const height = (count / maxCount) * 140;
    const yTop = 180 - height;
    return [cx, Math.round(yTop)];
  });
  const pathD = points.map((p, i) => `${i===0? 'M' : 'L'} ${p[0]} ${p[1]}`).join(' ');

  const onEnter = (e, idx) => {
    const rect = chartRef.current.getBoundingClientRect();
    // support keyboard callers where e may be a synthetic event without clientX
    let x = 0, y = 0;
    if(e && e.clientX !== undefined){
      x = e.clientX - rect.left;
      y = e.clientY - rect.top;
    } else {
      // center of the bar element
      const barEl = barRefs.current[idx];
      if(barEl){
        const b = barEl.getBoundingClientRect();
        x = (b.left + b.right)/2 - rect.left;
        y = (b.top + b.bottom)/2 - rect.top;
      }
    }
    setTooltip({ visible: true, x, y, year: years[idx], items: perYearItems[idx] });
  };
  const onLeave = () => setTooltip({ visible:false, x:0, y:0, year:null, items:[] });
  const onClick = (e, idx) => {
    // toggle on mobile
    if(tooltip.visible && tooltip.year === years[idx]) onLeave(); else onEnter(e, idx);
  };

  const focusBar = (idx) => {
    const el = barRefs.current[idx];
    if(el && el.focus) el.focus();
  };

  const onKeyDown = (e, idx) => {
    if(e.key === 'Enter' || e.key === ' '){
      e.preventDefault();
      onEnter({}, idx);
      return;
    }
    if(e.key === 'ArrowLeft'){
      e.preventDefault();
      const prev = Math.max(0, idx-1);
      focusBar(prev);
      return;
    }
    if(e.key === 'ArrowRight'){
      e.preventDefault();
      const next = Math.min(years.length-1, idx+1);
      focusBar(next);
      return;
    }
    if(e.key === 'Escape'){
      onLeave();
      return;
    }
  };

  // announce tooltip content for screen readers
  useEffect(() => {
    if(tooltip.visible && tooltip.year){
      const msg = t('achievements.chart_tooltip_announce', { count: tooltip.items.length, year: tooltip.year });
      setAnnounce(msg);
    } else {
      setAnnounce('');
    }
  }, [tooltip, t]);

  return (
    <div className="awards-chart" ref={chartRef} role="img" aria-label={`Awards chart from ${years[0]} to ${years[years.length-1]}`}>
      <div className="chart-inner">
        <svg viewBox={`0 0 ${years.length * 60} 220`} preserveAspectRatio="xMidYMid meet" className="awards-svg">
          <defs>
            <linearGradient id="barGrad" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#26C6DA" />
              <stop offset="100%" stopColor="#4DD0E1" />
            </linearGradient>
          </defs>

          {[0,1,2,3,4].map(i => (
            <line key={i} x1={0} x2={years.length*60} y1={180 - i*36} y2={180 - i*36} stroke="rgba(20,30,40,0.05)" />
          ))}

          {/* sparkline */}
          <path d={pathD} className={`sparkline ${animated ? 'sparkline-animate' : ''}`} fill="none" stroke="#0b6b6b" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />

          {years.map((y, idx) => {
            const cx = 30 + idx*60;
            const count = counts[idx];
            const height = (count / maxCount) * 140; // px
            const yTop = 180 - height;
            return (
              <g key={y}
                 ref={el => barRefs.current[idx] = el}
                 tabIndex={0}
                 role="button"
                 aria-label={t('achievements.chart_tooltip_announce', { count: count, year: y })}
                 className="bar-group" transform={`translate(${cx},0)`}
                 onMouseEnter={(e) => onEnter(e, idx)} onMouseLeave={onLeave} onClick={(e) => onClick(e, idx)}
                 onKeyDown={(e) => onKeyDown(e, idx)}>
                <rect x={-18} y={animated ? yTop : 180} width={36} height={animated ? height : 0} className={`bar`} fill="url(#barGrad)" rx="6" ry="6" />
                <text x={0} y={202} textAnchor="middle" className="bar-label">{y}</text>
                <text x={0} y={170} textAnchor="middle" className="bar-count">{animated ? count : ''}</text>
              </g>
            );
          })}
        </svg>
        {tooltip.visible ? (() => {
          // compute clamped position inside chart container
          const rect = chartRef.current ? chartRef.current.getBoundingClientRect() : { width: 800, height: 220 };
          const maxW = 260;
          let left = tooltip.x + 12;
          // clamp
          left = Math.min(Math.max(left, 8), Math.max(8, rect.width - 8 - maxW));
          let top = tooltip.y - 8;
          // if too close to top, push below
          if(top < 8) top = tooltip.y + 18;
          const style = { left: left, top: top };
          return (
            <>
              <div className="awards-tooltip" role="dialog" aria-label={t('achievements.tooltip_for_year', { year: tooltip.year, defaultValue: `Year ${tooltip.year}` })} style={style}>
                <div className="tooltip-year">{tooltip.year}</div>
                <ul>
                  {tooltip.items.length > 0 ? tooltip.items.map(it => (
                    <li key={it.id}>{it.titleKey ? t(it.titleKey) : it.title}</li>
                  )) : <li>{t('achievements.no_awards', '—')}</li>}
                </ul>
              </div>
              <div className="sr-only" aria-live="polite">{announce}</div>
            </>
          );
        })() : null}
      </div>
  <div className="chart-caption">{t('achievements.chart_caption', 'Số giải thưởng / năm — di chuột hoặc chạm vào cột để xem chi tiết')}</div>
    </div>
  );
}
