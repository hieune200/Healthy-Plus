import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleUp } from '@fortawesome/free-solid-svg-icons';
import '../Styles/Hero.css';
import { useTranslation } from 'react-i18next';

export default function ScrollTop({ threshold = 600 }){
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(()=>{
    const onScroll = () => setVisible(window.scrollY > threshold);
    window.addEventListener('scroll', onScroll);
    onScroll();
    return ()=> window.removeEventListener('scroll', onScroll);
  },[threshold]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div onClick={scrollToTop} className={`scroll-up ${visible? 'show-scroll':''}`} aria-hidden={!visible} title={t('scroll_top')}>
      <FontAwesomeIcon icon={faAngleUp} />
    </div>
  );
}
