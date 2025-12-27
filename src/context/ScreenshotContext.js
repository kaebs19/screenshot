import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { DEFAULT_DEVICES } from '../constants/devices';
import { GRADIENTS } from '../constants/gradients';
import { saveProject, loadProject } from '../utils/storage';

const ScreenshotContext = createContext();

// الحالة الابتدائية
const initialState = {
  // الصور
  iphoneImages: [],
  ipadImages: [],
  watchImages: [],

  // الأجهزة المحددة
  selectedIphone: DEFAULT_DEVICES.iPhone,
  selectedIpad: DEFAULT_DEVICES.iPad,
  selectedWatch: DEFAULT_DEVICES.Watch,

  // الفهارس
  currentIphoneIndex: 0,
  currentIpadIndex: 0,
  currentWatchIndex: 0,

  // الخلفية
  backgroundType: 'gradient',
  selectedGradient: GRADIENTS[0].value,
  customColor1: '#667eea',
  customColor2: '#764ba2',
  backgroundImage: null,

  // النص
  textColor: '#ffffff',
  showText: true,
  fontSize: 'medium',
  fontWeight: 'bold',
  fontFamily: 'Cairo',
  textPosition: 'top',

  // تأثيرات النص
  textShadowEnabled: false,
  textShadowBlur: 10,
  textShadowColor: '#000000',
  textStrokeEnabled: false,
  textStrokeWidth: 2,
  textStrokeColor: '#000000',
  textGlowEnabled: false,
  textGlowColor: '#ffffff',

  // الجهاز
  deviceScale: 0.85,
  devicePosition: 'center',
  showDeviceFrame: true,

  // المسافات
  textTopPadding: 60,
  textBottomPadding: 80,
  deviceTopMargin: 50,
  deviceBottomMargin: 50,

  // الظلال
  enableAdvancedShadow: false,
  shadowBlur: 40,
  shadowOffsetX: 0,
  shadowOffsetY: 20,
  shadowOpacity: 0.3,
  shadowColor: '#000000',

  // التصدير
  exportFormat: 'png',
  exportQuality: 1.0,
  exportIphone: true,
  exportIpad: true,
  exportWatch: true,
  isExporting: false,
  appName: '',

  // UI
  activeTab: 'images',
  activeDeviceTab: 'iPhone'
};

// Reducer
const screenshotReducer = (state, action) => {
  switch (action.type) {
    case 'SET_FIELD':
      return { ...state, [action.field]: action.value };

    case 'ADD_IMAGES':
      return {
        ...state,
        [`${action.deviceType.toLowerCase()}Images`]: [
          ...state[`${action.deviceType.toLowerCase()}Images`],
          ...action.images
        ]
      };

    case 'UPDATE_IMAGE_TEXT':
      const imagesKey = `${action.deviceType.toLowerCase()}Images`;
      return {
        ...state,
        [imagesKey]: state[imagesKey].map((img, idx) =>
          idx === action.index ? { ...img, [action.field]: action.value } : img
        )
      };

    case 'REMOVE_IMAGE':
      const deviceKey = `${action.deviceType.toLowerCase()}Images`;
      const indexKey = `current${action.deviceType}Index`;
      const newImages = state[deviceKey].filter((_, i) => i !== action.index);
      return {
        ...state,
        [deviceKey]: newImages,
        [indexKey]: Math.min(state[indexKey], Math.max(0, newImages.length - 1))
      };

    case 'COPY_TEXT_TO_TYPE':
      const typeKey = `${action.deviceType.toLowerCase()}Images`;
      return {
        ...state,
        [typeKey]: state[typeKey].map(img => ({
          ...img,
          title: action.title,
          description: action.description
        }))
      };

    case 'COPY_TEXT_TO_ALL':
      return {
        ...state,
        iphoneImages: state.iphoneImages.map(img => ({ ...img, title: action.title, description: action.description })),
        ipadImages: state.ipadImages.map(img => ({ ...img, title: action.title, description: action.description })),
        watchImages: state.watchImages.map(img => ({ ...img, title: action.title, description: action.description }))
      };

    case 'LOAD_PRESET':
      return { ...state, ...action.settings };

    case 'LOAD_PROJECT':
      return { ...state, ...action.data };

    case 'RESET_STATE':
      return initialState;

    default:
      return state;
  }
};

// Provider
export const ScreenshotProvider = ({ children }) => {
  const [state, dispatch] = useReducer(screenshotReducer, initialState);

  // حفظ تلقائي
  useEffect(() => {
    const timer = setTimeout(() => {
      saveProject(state);
    }, 2000);

    return () => clearTimeout(timer);
  }, [state]);

  // تحميل المشروع عند البدء
  useEffect(() => {
    const savedProject = loadProject();
    if (savedProject) {
      dispatch({ type: 'LOAD_PROJECT', data: savedProject });
    }
  }, []);

  const setField = useCallback((field, value) => {
    dispatch({ type: 'SET_FIELD', field, value });
  }, []);

  const addImages = useCallback((deviceType, images) => {
    dispatch({ type: 'ADD_IMAGES', deviceType, images });
  }, []);

  const updateImageText = useCallback((deviceType, index, field, value) => {
    dispatch({ type: 'UPDATE_IMAGE_TEXT', deviceType, index, field, value });
  }, []);

  const removeImage = useCallback((deviceType, index) => {
    dispatch({ type: 'REMOVE_IMAGE', deviceType, index });
  }, []);

  const copyTextToType = useCallback((deviceType, title, description) => {
    dispatch({ type: 'COPY_TEXT_TO_TYPE', deviceType, title, description });
  }, []);

  const copyTextToAll = useCallback((title, description) => {
    dispatch({ type: 'COPY_TEXT_TO_ALL', title, description });
  }, []);

  const loadPreset = useCallback((settings) => {
    dispatch({ type: 'LOAD_PRESET', settings });
  }, []);

  const value = {
    state,
    setField,
    addImages,
    updateImageText,
    removeImage,
    copyTextToType,
    copyTextToAll,
    loadPreset,
    dispatch
  };

  return (
    <ScreenshotContext.Provider value={value}>
      {children}
    </ScreenshotContext.Provider>
  );
};

export const useScreenshot = () => {
  const context = useContext(ScreenshotContext);
  if (!context) {
    throw new Error('useScreenshot must be used within ScreenshotProvider');
  }
  return context;
};
