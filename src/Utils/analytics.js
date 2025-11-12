// Lightweight analytics bridge: listens for custom events and forwards to window.dataLayer (if present)
// Also logs to console as fallback for debugging.
function pushEvent(name, detail){
  try{
    if(window && window.dataLayer && typeof window.dataLayer.push === 'function'){
      window.dataLayer.push({ event: name, ...detail });
    } else {
      // fallback logging for local dev
      console.log('[analytics]', name, detail);
    }
  }catch(e){ /* ignore */ }
}

export default function initAnalytics(){
  if(typeof window === 'undefined') return;
  // guard: only init once
  if(window.__hp_analytics_inited) return;
  window.__hp_analytics_inited = true;

  window.addEventListener('hp_preview_open', (e) => { pushEvent('hp_preview_open', e.detail || {}); });
  window.addEventListener('hp_profile_open', (e) => { pushEvent('hp_profile_open', e.detail || {}); });
  window.addEventListener('hp_profile_view', (e) => { pushEvent('hp_profile_view', e.detail || {}); });
}
