// Safe wrapper around localStorage. Always swallow errors (e.g., private mode)
// Use getRaw/setRaw for string values and getJSON/setJSON for objects.
const storage = {
  getRaw(key, defaultValue = null) {
    try {
      const v = localStorage.getItem(key);
      return v === null ? defaultValue : v;
    } catch (e) {
      return defaultValue;
    }
  },
  setRaw(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) { /* ignore */ }
  },
  getJSON(key, defaultValue = null) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return defaultValue;
      return JSON.parse(raw);
    } catch (e) {
      return defaultValue;
    }
  },
  setJSON(key, obj) {
    try {
      localStorage.setItem(key, JSON.stringify(obj));
    } catch (e) { /* ignore */ }
  },
  remove(key) {
    try { localStorage.removeItem(key); } catch(e) { /* ignore */ }
  }
};

export default storage;
