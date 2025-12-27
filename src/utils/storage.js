// دوال التخزين المحلي

const STORAGE_KEYS = {
  PRESETS: 'screenshotPresets',
  PROJECT: 'screenshotProject',
  SETTINGS: 'screenshotSettings'
};

// حفظ البيانات
export const saveToStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error('Error saving to storage:', error);
    return false;
  }
};

// قراءة البيانات
export const loadFromStorage = (key, defaultValue = null) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  } catch (error) {
    console.error('Error loading from storage:', error);
    return defaultValue;
  }
};

// حذف البيانات
export const removeFromStorage = (key) => {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error('Error removing from storage:', error);
    return false;
  }
};

// حفظ المشروع
export const saveProject = (projectData) => {
  return saveToStorage(STORAGE_KEYS.PROJECT, {
    ...projectData,
    lastSaved: new Date().toISOString()
  });
};

// تحميل المشروع
export const loadProject = () => {
  return loadFromStorage(STORAGE_KEYS.PROJECT, null);
};

// حفظ الإعدادات
export const savePreset = (preset) => {
  const presets = loadFromStorage(STORAGE_KEYS.PRESETS, []);
  const newPresets = [...presets, { ...preset, id: Date.now() }];
  return saveToStorage(STORAGE_KEYS.PRESETS, newPresets);
};

// تحميل الإعدادات المحفوظة
export const loadPresets = () => {
  return loadFromStorage(STORAGE_KEYS.PRESETS, []);
};

// حذف preset
export const deletePreset = (id) => {
  const presets = loadFromStorage(STORAGE_KEYS.PRESETS, []);
  const newPresets = presets.filter(p => p.id !== id);
  return saveToStorage(STORAGE_KEYS.PRESETS, newPresets);
};

export { STORAGE_KEYS };
