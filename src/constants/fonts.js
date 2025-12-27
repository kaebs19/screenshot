// الخطوط العربية
export const ARABIC_FONTS = [
  { name: 'Cairo', displayName: 'القاهرة (Cairo)', value: 'Cairo' },
  { name: 'Tajawal', displayName: 'تجوال (Tajawal)', value: 'Tajawal' },
  { name: 'Almarai', displayName: 'المرعي (Almarai)', value: 'Almarai' },
  { name: 'IBM+Plex+Sans+Arabic', displayName: 'IBM Plex Arabic', value: 'IBM Plex Sans Arabic' },
  { name: 'Noto+Kufi+Arabic', displayName: 'نوتو كوفي (Noto Kufi)', value: 'Noto Kufi Arabic' },
  { name: 'Amiri', displayName: 'أميري (Amiri)', value: 'Amiri' },
  { name: 'Changa', displayName: 'تشانجا (Changa)', value: 'Changa' },
  { name: 'Lateef', displayName: 'لطيف (Lateef)', value: 'Lateef' }
];

// دالة تحميل الخط ديناميكياً
export const loadGoogleFont = (fontName) => {
  const existingLink = document.querySelector(`link[href*="${fontName}"]`);
  if (existingLink) return Promise.resolve();

  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.href = `https://fonts.googleapis.com/css2?family=${fontName}:wght@300;400;700&display=swap`;
    link.rel = 'stylesheet';
    link.onload = () => resolve();
    link.onerror = () => reject();
    document.head.appendChild(link);
  });
};
