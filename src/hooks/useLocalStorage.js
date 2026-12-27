import { useState, useEffect } from "react";

// Seperti useState, tapi nilainya disimpan di LocalStorage
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* penyimpanan diblokir */ }
  }, [key, value]);

  return [value, setValue];
}
