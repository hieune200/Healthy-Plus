import React, { useState, useEffect } from "react";
import { customerReviews } from "../Scripts/reviews";
// no router links needed here after removing login prompt
import { StarIcon } from './ui/Icons';
import "../Styles/Reviews.css";
import { useTranslation } from 'react-i18next';
import storage from '../Utils/storage';

function Reviews() {
  // keep a local copy of reviews so we can simulate adding one
  const { t, i18n } = useTranslation();
  const [reviews, setReviews] = useState(customerReviews || []);
  const [index, setIndex] = useState(0);
  const [current, setCurrent] = useState(reviews[0] || {});
  const [user, setUser] = useState(null);
  const [paused, setPaused] = useState(false);
  const [animating, setAnimating] = useState(false);

  // review form state
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    setCurrent(reviews[index] || {});
  }, [index, reviews]);

  // trigger a short slide animation whenever the index changes
  useEffect(() => {
    setAnimating(true);
    const t = setTimeout(() => setAnimating(false), 600);
    return () => clearTimeout(t);
  }, [index]);

  // autoplay: advance the review every few seconds when not paused
  useEffect(() => {
    if (paused || reviews.length <= 1) return;
    const id = setInterval(() => {
      setIndex(i => (i >= reviews.length - 1 ? 0 : i + 1));
    }, 5000);
    return () => clearInterval(id);
  }, [paused, reviews.length]);

  useEffect(() => {
    // read localStorage for logged-in user (hp_user expected)
    try {
      const raw = storage.getRaw('hp_user');
      setUser(raw ? JSON.parse(raw) : null);
    } catch (e) {
      setUser(null);
    }

    // If there is a saved reviews list, load it (persisted simulation)
    try {
      const stored = storage.getJSON('hp_reviews');
      if (stored) setReviews(stored);
    } catch (e) {
      // ignore parse errors and keep default reviews
    }

    // listen for storage events (other tabs or login flow) to update user & reviews
    const onStorage = (ev) => {
      if (ev.key === 'hp_user') {
        try { setUser(ev.newValue ? JSON.parse(ev.newValue) : null); } catch(e){ setUser(null); }
      }
      if (ev.key === 'hp_reviews') {
        try { setReviews(ev.newValue ? JSON.parse(ev.newValue) : customerReviews); } catch(e){}
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const reviewsLength = reviews.length - 1;

  const backBtnClick = () => setIndex(i => (i <= 0 ? reviewsLength : i - 1));
  const frontBtnClick = () => setIndex(i => (i >= reviewsLength ? 0 : i + 1));

  const handleSubmit = (e) => {
    e.preventDefault();
    // simulate adding a review locally
    const author = (user && user.masked) ? user.masked : 'Người dùng';
    // store new reviews in current language as message object
    const newReview = { name: author, location: '', rating: rating, message: { [i18n.language || 'vi']: message }, date: new Date().toISOString().split('T')[0] };
    setReviews(r => {
      const next = [newReview, ...r];
      try { storage.setJSON('hp_reviews', next); } catch(e){}
      return next;
    });
    setRating(5);
    setMessage('');
    setSubmitSuccess(true);
    // move to the new review
    setIndex(0);
    setTimeout(()=>setSubmitSuccess(false), 3000);
  };

  // small interactive star rating component used in the form
  const StarRating = ({ value, onChange, size=20 }) => {
    const [hover, setHover] = useState(0);
    return (
      <div className="rw-star-rating" role="radiogroup" aria-label="Đánh giá sao">
        {Array.from({length:5}).map((_,i)=>{
          const idx = i+1;
          const filled = hover ? idx <= hover : idx <= value;
          return (
            <span
              key={idx}
              className="rw-star"
              role="radio"
              aria-checked={filled}
              onMouseEnter={()=>setHover(idx)}
              onMouseLeave={()=>setHover(0)}
              onClick={()=>onChange(idx)}
              style={{ color: filled ? '#FFC107' : '#CBD5E1' }}
            >
              <StarIcon size={size} filled={filled} />
            </span>
          );
        })}
      </div>
    );
  };

  return (
    <div className="review-section" id="reviews">
      <div className="rw-text-content">
        <p className="rw-text-title">
          {t('reviews_heading_prefix')} <span className="rw-text-num">1500+ {t('reviews_heading_suffix')}</span>
        </p>

        <p className="rw-text-desc">{t('reviews_subheading')}</p>

        <p
          className={"rw-text-format" + (animating ? " is-anim" : "")}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={() => {
            setPaused(true);
          }}
          onTouchEnd={() => {
            // resume autoplay after short delay when touch ends
            setTimeout(() => setPaused(false), 3500);
          }}
          tabIndex={0}
        >
          <span className="rw-text-quote1">''</span>
          <span className="rw-review">{current && (typeof current.message === 'string' ? current.message : (current.message[i18n.language] || current.message.vi || current.message.en || ''))}</span>
          <span className="rw-text-quote2">''</span>
        </p>

        <div className="rw-authors">
          <div className={"rw-names" + (animating ? " is-anim" : "") }>
            <p className="rw-reviewer-name">{current && current.name}</p>
            <p className="rw-reviewer-place">{current && current.location}</p>
          </div>

          <div className="rw-btns">
            <button
              className="rw-next-btn"
              type="button"
              onClick={backBtnClick}
            >
              ←
            </button>
            <button
              className="rw-next-btn"
              type="button"
              onClick={frontBtnClick}
            >
              →
            </button>
          </div>
        </div>

        {/* Login gated review form */}
        <div className="rw-review-form">
          {user ? (
            <form onSubmit={handleSubmit} className="rw-form">
              <label>{t('reviews_form_label')}</label>
              <div className="rw-form-row">
                <StarRating value={rating} onChange={setRating} size={20} />
                <button className="rw-submit-btn" type="submit">{t('reviews_form_submit')}</button>
              </div>
              <textarea placeholder={t('reviews_form_placeholder')} value={message} onChange={e=>setMessage(e.target.value)} required />
              {submitSuccess && <div className="rw-submit-success">{t('reviews_submit_thanks')}</div>}
            </form>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default Reviews;
