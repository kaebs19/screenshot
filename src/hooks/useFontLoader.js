import { useEffect, useState } from 'react';
import { loadGoogleFont } from '../constants/fonts';

export const useFontLoader = (fontFamily) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!fontFamily) return;

    setLoaded(false);
    setError(null);

    // تحويل اسم الخط للصيغة الصحيحة
    const fontName = fontFamily.replace(/\s+/g, '+');

    loadGoogleFont(fontName)
      .then(() => setLoaded(true))
      .catch((err) => setError(err));
  }, [fontFamily]);

  return { loaded, error };
};
