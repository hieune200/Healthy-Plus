import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en/translation.json';
import vi from './locales/vi/translation.json';
import storage from './Utils/storage';

const resources = {
  en: { translation: en },
  vi: { translation: vi },
};

const stored = (() => {
  return storage.getRaw('hp_lang', 'vi');
})();

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: stored,
    fallbackLng: 'vi',
    interpolation: { escapeValue: false },
    react: { useSuspense: false }
  });

// Listen for language changes from other tabs or manual events
function applyStoredLang(){
  try{
    const s = storage.getRaw('hp_lang');
    if(s && s !== i18n.language){
      i18n.changeLanguage(s);
    }
  }catch(e){}
}

window.addEventListener('hp_lang_changed', applyStoredLang);
window.addEventListener('storage', (e) => {
  if(e.key === 'hp_lang') applyStoredLang();
});

export default i18n;
