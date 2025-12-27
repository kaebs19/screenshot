import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Download, Upload, Type, Palette, Smartphone, Minimize2, AlignCenter, ArrowUp, ArrowDown, X, Cloud, FileImage, Watch, Tablet, Image, Copy, Save, FolderOpen, Sparkles, Archive, Settings2 } from 'lucide-react';

// تحميل الخطوط العربية
const loadGoogleFont = (fontName) => {
  const link = document.createElement('link');
  link.href = `https://fonts.googleapis.com/css2?family=${fontName}:wght@300;400;700&display=swap`;
  link.rel = 'stylesheet';
  document.head.appendChild(link);
};

const ARABIC_FONTS = [
  { name: 'Cairo', displayName: 'القاهرة (Cairo)', value: 'Cairo' },
  { name: 'Tajawal', displayName: 'تجوال (Tajawal)', value: 'Tajawal' },
  { name: 'Almarai', displayName: 'المرعي (Almarai)', value: 'Almarai' },
  { name: 'IBM+Plex+Sans+Arabic', displayName: 'IBM Plex Arabic', value: 'IBM Plex Sans Arabic' },
  { name: 'Noto+Kufi+Arabic', displayName: 'نوتو كوفي (Noto Kufi)', value: 'Noto Kufi Arabic' },
  { name: 'Amiri', displayName: 'أميري (Amiri)', value: 'Amiri' },
  { name: 'Changa', displayName: 'تشانجا (Changa)', value: 'Changa' },
  { name: 'Lateef', displayName: 'لطيف (Lateef)', value: 'Lateef' }
];

ARABIC_FONTS.forEach(font => loadGoogleFont(font.name));

// مقاييس الأجهزة
const DEVICE_SPECS = {
  'iPhone 6.9': { width: 1320, height: 2868, screenWidth: 1220, screenHeight: 2768, cornerRadius: 55, displayName: 'iPhone 6.9" (1320×2868)', type: 'iPhone' },
  'iPhone 6.7': { width: 1290, height: 2796, screenWidth: 1190, screenHeight: 2696, cornerRadius: 55, displayName: 'iPhone 6.7" (1290×2796)', type: 'iPhone' },
  'iPhone 6.5': { width: 1284, height: 2778, screenWidth: 1179, screenHeight: 2556, cornerRadius: 55, displayName: 'iPhone 6.5" (1284×2778)', type: 'iPhone' },
  'iPhone 5.5': { width: 1242, height: 2208, screenWidth: 1125, screenHeight: 2001, cornerRadius: 0, displayName: 'iPhone 5.5" (1242×2208)', type: 'iPhone' },
  'iPad Pro 13': { width: 2064, height: 2752, screenWidth: 1966, screenHeight: 2654, cornerRadius: 40, displayName: 'iPad Pro 13" (2064×2752)', type: 'iPad' },
  'iPad Pro 11': { width: 1668, height: 2388, screenWidth: 1568, screenHeight: 2288, cornerRadius: 40, displayName: 'iPad Pro 11" (1668×2388)', type: 'iPad' },
  'Watch Ultra': { width: 410, height: 502, screenWidth: 390, screenHeight: 482, cornerRadius: 35, displayName: 'Apple Watch Ultra (410×502)', type: 'Watch' },
  'Watch Series 10': { width: 416, height: 496, screenWidth: 396, screenHeight: 476, cornerRadius: 35, displayName: 'Watch Series 10 (416×496)', type: 'Watch' },
  'Watch Series 9': { width: 396, height: 484, screenWidth: 376, screenHeight: 464, cornerRadius: 30, displayName: 'Watch Series 9 (396×484)', type: 'Watch' }
};

// الخلفيات المتدرجة
const GRADIENTS = [
  { name: 'أزرق سماوي', value: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
  { name: 'وردي ناعم', value: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
  { name: 'أخضر نعناع', value: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
  { name: 'برتقالي دافئ', value: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
  { name: 'بنفسجي ملكي', value: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)' },
  { name: 'أحمر ناري', value: 'linear-gradient(135deg, #ff0844 0%, #ffb199 100%)' },
  { name: 'أزرق داكن', value: 'linear-gradient(135deg, #2b5876 0%, #4e4376 100%)' },
  { name: 'ذهبي فاخر', value: 'linear-gradient(135deg, #f12711 0%, #f5af19 100%)' },
  { name: 'أبيض نقي', value: 'linear-gradient(135deg, #ffffff 0%, #e0e0e0 100%)' },
  { name: 'أسود أنيق', value: 'linear-gradient(135deg, #000000 0%, #434343 100%)' },
  { name: 'غروب الشمس', value: 'linear-gradient(135deg, #ff6e7f 0%, #bfe9ff 100%)' },
  { name: 'أخضر زمردي', value: 'linear-gradient(135deg, #56ab2f 0%, #a8e063 100%)' },
  { name: 'ليلة مقمرة', value: 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)' },
  { name: 'بحر هادئ', value: 'linear-gradient(135deg, #2e3192 0%, #1bffff 100%)' },
  { name: 'لافندر حالم', value: 'linear-gradient(135deg, #c471f5 0%, #fa71cd 100%)' }
];

// قوالب النصوص الجاهزة
const TEXT_TEMPLATES = [
  { title: 'تصميم بسيط وأنيق', description: 'واجهة سهلة الاستخدام' },
  { title: 'سريع وآمن', description: 'حماية بياناتك أولويتنا' },
  { title: 'ابدأ مجاناً', description: 'بدون إعلانات مزعجة' },
  { title: 'الميزة الجديدة', description: 'اكتشف تجربة مميزة' },
  { title: 'تتبع تقدمك', description: 'إحصائيات مفصلة' },
  { title: 'مزامنة تلقائية', description: 'على جميع أجهزتك' },
  { title: 'الوضع الداكن', description: 'راحة لعينيك' },
  { title: 'إشعارات ذكية', description: 'لا تفوت أي تحديث' }
];

// دوال الرسم
const drawRoundedRect = (ctx, x, y, width, height, radius) => {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
  ctx.fill();
};

const drawRoundedRectPath = (ctx, x, y, width, height, radius) => {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
};

const wrapText = (ctx, text, x, y, maxWidth, lineHeight) => {
  const words = text.split(' ');
  let line = '';
  let currentY = y;

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    
    if (metrics.width > maxWidth && n > 0) {
      ctx.fillText(line, x, currentY);
      line = words[n] + ' ';
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, currentY);
};

export default function App() {
  // صور منفصلة لكل نوع جهاز
  const [iphoneImages, setIphoneImages] = useState([]);
  const [ipadImages, setIpadImages] = useState([]);
  const [watchImages, setWatchImages] = useState([]);
  
  // الجهاز المحدد
  const [selectedIphone, setSelectedIphone] = useState('iPhone 6.9');
  const [selectedIpad, setSelectedIpad] = useState('iPad Pro 13');
  const [selectedWatch, setSelectedWatch] = useState('Watch Ultra');
  
  // الفهرس الحالي
  const [currentIphoneIndex, setCurrentIphoneIndex] = useState(0);
  const [currentIpadIndex, setCurrentIpadIndex] = useState(0);
  const [currentWatchIndex, setCurrentWatchIndex] = useState(0);
  
  // إعدادات الخلفية
  const [backgroundType, setBackgroundType] = useState('gradient'); // gradient, custom, image
  const [selectedGradient, setSelectedGradient] = useState(GRADIENTS[0].value);
  const [customColor1, setCustomColor1] = useState('#667eea');
  const [customColor2, setCustomColor2] = useState('#764ba2');
  const [backgroundImage, setBackgroundImage] = useState(null);
  
  // إعدادات النص
  const [textColor, setTextColor] = useState('#ffffff');
  const [showText, setShowText] = useState(true);
  const [fontSize, setFontSize] = useState('medium');
  const [fontWeight, setFontWeight] = useState('bold');
  const [fontFamily, setFontFamily] = useState('Cairo');
  const [textPosition, setTextPosition] = useState('top');
  
  // تأثيرات النص
  const [textShadowEnabled, setTextShadowEnabled] = useState(false);
  const [textShadowBlur, setTextShadowBlur] = useState(10);
  const [textShadowColor, setTextShadowColor] = useState('#000000');
  const [textStrokeEnabled, setTextStrokeEnabled] = useState(false);
  const [textStrokeWidth, setTextStrokeWidth] = useState(2);
  const [textStrokeColor, setTextStrokeColor] = useState('#000000');
  const [textGlowEnabled, setTextGlowEnabled] = useState(false);
  const [textGlowColor, setTextGlowColor] = useState('#ffffff');
  
  // إعدادات الجهاز
  const [deviceScale, setDeviceScale] = useState(0.85);
  const [devicePosition, setDevicePosition] = useState('center');
  const [showDeviceFrame, setShowDeviceFrame] = useState(true);
  
  // المسافات
  const [textTopPadding, setTextTopPadding] = useState(60);
  const [textBottomPadding, setTextBottomPadding] = useState(80);
  const [deviceTopMargin, setDeviceTopMargin] = useState(50);
  const [deviceBottomMargin, setDeviceBottomMargin] = useState(50);
  
  // الظلال
  const [enableAdvancedShadow, setEnableAdvancedShadow] = useState(false);
  const [shadowBlur, setShadowBlur] = useState(40);
  const [shadowOffsetX, setShadowOffsetX] = useState(0);
  const [shadowOffsetY, setShadowOffsetY] = useState(20);
  const [shadowOpacity, setShadowOpacity] = useState(0.3);
  const [shadowColor, setShadowColor] = useState('#000000');
  
  // التصدير
  const [exportFormat, setExportFormat] = useState('png');
  const [exportQuality, setExportQuality] = useState(1.0);
  const [exportIphone, setExportIphone] = useState(true);
  const [exportIpad, setExportIpad] = useState(true);
  const [exportWatch, setExportWatch] = useState(true);
  const [isExporting, setIsExporting] = useState(false);
  const [appName, setAppName] = useState('');
  
  // Presets
  const [savedPresets, setSavedPresets] = useState([]);
  const [presetName, setPresetName] = useState('');
  
  // Tab النشط
  const [activeTab, setActiveTab] = useState('images');
  const [activeDeviceTab, setActiveDeviceTab] = useState('iPhone');
  
  const canvasRef = useRef(null);
  const iphoneInputRef = useRef(null);
  const ipadInputRef = useRef(null);
  const watchInputRef = useRef(null);
  const bgImageInputRef = useRef(null);

  // الحصول على النص الحالي
  const getCurrentImageData = useCallback(() => {
    if (activeDeviceTab === 'iPhone' && iphoneImages[currentIphoneIndex]) {
      return iphoneImages[currentIphoneIndex];
    } else if (activeDeviceTab === 'iPad' && ipadImages[currentIpadIndex]) {
      return ipadImages[currentIpadIndex];
    } else if (activeDeviceTab === 'Watch' && watchImages[currentWatchIndex]) {
      return watchImages[currentWatchIndex];
    }
    return { title: '', description: '' };
  }, [activeDeviceTab, iphoneImages, ipadImages, watchImages, currentIphoneIndex, currentIpadIndex, currentWatchIndex]);

  // تحديث نص الصورة الحالية
  const updateCurrentImageText = (field, value) => {
    if (activeDeviceTab === 'iPhone') {
      setIphoneImages(prev => prev.map((img, idx) => 
        idx === currentIphoneIndex ? { ...img, [field]: value } : img
      ));
    } else if (activeDeviceTab === 'iPad') {
      setIpadImages(prev => prev.map((img, idx) => 
        idx === currentIpadIndex ? { ...img, [field]: value } : img
      ));
    } else if (activeDeviceTab === 'Watch') {
      setWatchImages(prev => prev.map((img, idx) => 
        idx === currentWatchIndex ? { ...img, [field]: value } : img
      ));
    }
  };

  // نسخ النص لجميع الصور من نفس النوع
  const copyTextToAllSameType = () => {
    const currentData = getCurrentImageData();
    if (!currentData.title && !currentData.description) return;
    
    if (activeDeviceTab === 'iPhone') {
      setIphoneImages(prev => prev.map(img => ({ ...img, title: currentData.title, description: currentData.description })));
    } else if (activeDeviceTab === 'iPad') {
      setIpadImages(prev => prev.map(img => ({ ...img, title: currentData.title, description: currentData.description })));
    } else if (activeDeviceTab === 'Watch') {
      setWatchImages(prev => prev.map(img => ({ ...img, title: currentData.title, description: currentData.description })));
    }
  };

  // نسخ النص لجميع الصور
  const copyTextToAll = () => {
    const currentData = getCurrentImageData();
    if (!currentData.title && !currentData.description) return;
    
    setIphoneImages(prev => prev.map(img => ({ ...img, title: currentData.title, description: currentData.description })));
    setIpadImages(prev => prev.map(img => ({ ...img, title: currentData.title, description: currentData.description })));
    setWatchImages(prev => prev.map(img => ({ ...img, title: currentData.title, description: currentData.description })));
  };

  // تطبيق قالب نص
  const applyTextTemplate = (template) => {
    updateCurrentImageText('title', template.title);
    updateCurrentImageText('description', template.description);
  };

  // حفظ Preset
  const savePreset = () => {
    if (!presetName.trim()) return;
    
    const preset = {
      id: Date.now(),
      name: presetName,
      settings: {
        backgroundType, selectedGradient, customColor1, customColor2,
        textColor, fontSize, fontWeight, fontFamily, textPosition,
        textShadowEnabled, textShadowBlur, textShadowColor,
        textStrokeEnabled, textStrokeWidth, textStrokeColor,
        textGlowEnabled, textGlowColor,
        deviceScale, devicePosition, showDeviceFrame,
        textTopPadding, textBottomPadding, deviceTopMargin, deviceBottomMargin,
        enableAdvancedShadow, shadowBlur, shadowOffsetX, shadowOffsetY, shadowOpacity, shadowColor
      }
    };
    
    setSavedPresets(prev => [...prev, preset]);
    setPresetName('');
    
    // حفظ في localStorage
    const presets = JSON.parse(localStorage.getItem('screenshotPresets') || '[]');
    localStorage.setItem('screenshotPresets', JSON.stringify([...presets, preset]));
  };

  // تحميل Preset
  const loadPreset = (preset) => {
    const s = preset.settings;
    setBackgroundType(s.backgroundType);
    setSelectedGradient(s.selectedGradient);
    setCustomColor1(s.customColor1);
    setCustomColor2(s.customColor2);
    setTextColor(s.textColor);
    setFontSize(s.fontSize);
    setFontWeight(s.fontWeight);
    setFontFamily(s.fontFamily);
    setTextPosition(s.textPosition);
    setTextShadowEnabled(s.textShadowEnabled);
    setTextShadowBlur(s.textShadowBlur);
    setTextShadowColor(s.textShadowColor);
    setTextStrokeEnabled(s.textStrokeEnabled);
    setTextStrokeWidth(s.textStrokeWidth);
    setTextStrokeColor(s.textStrokeColor);
    setTextGlowEnabled(s.textGlowEnabled);
    setTextGlowColor(s.textGlowColor);
    setDeviceScale(s.deviceScale);
    setDevicePosition(s.devicePosition);
    setShowDeviceFrame(s.showDeviceFrame);
    setTextTopPadding(s.textTopPadding);
    setTextBottomPadding(s.textBottomPadding);
    setDeviceTopMargin(s.deviceTopMargin);
    setDeviceBottomMargin(s.deviceBottomMargin);
    setEnableAdvancedShadow(s.enableAdvancedShadow);
    setShadowBlur(s.shadowBlur);
    setShadowOffsetX(s.shadowOffsetX);
    setShadowOffsetY(s.shadowOffsetY);
    setShadowOpacity(s.shadowOpacity);
    setShadowColor(s.shadowColor);
  };

  // حذف Preset
  const deletePreset = (id) => {
    setSavedPresets(prev => prev.filter(p => p.id !== id));
    const presets = JSON.parse(localStorage.getItem('screenshotPresets') || '[]');
    localStorage.setItem('screenshotPresets', JSON.stringify(presets.filter(p => p.id !== id)));
  };

  // تحميل Presets من localStorage
  useEffect(() => {
    const presets = JSON.parse(localStorage.getItem('screenshotPresets') || '[]');
    setSavedPresets(presets);
  }, []);

  const getFontSize = useCallback((deviceType) => {
    const baseSizes = {
      small: { title: 45, description: 30 },
      medium: { title: 60, description: 40 },
      large: { title: 80, description: 55 }
    };
    
    if (deviceType === 'Watch') {
      return {
        title: baseSizes[fontSize].title * 0.3,
        description: baseSizes[fontSize].description * 0.3
      };
    }
    
    return baseSizes[fontSize] || baseSizes.medium;
  }, [fontSize]);
  
  const getFontWeight = useCallback(() => {
    const weights = { light: '300', normal: '400', bold: 'bold' };
    return weights[fontWeight] || 'bold';
  }, [fontWeight]);

  // دالة رسم الموك أب
  const drawMockup = useCallback((canvas, imageData, deviceKey) => {
    if (!canvas || !imageData || !imageData.image) return Promise.resolve();

    const { image, title: titleText, description: descriptionText } = imageData;

    return new Promise((resolve) => {
      const ctx = canvas.getContext('2d');
      const device = DEVICE_SPECS[deviceKey];
      
      canvas.width = device.width;
      canvas.height = device.height;

      // رسم الخلفية
      const drawBackground = () => {
        if (backgroundType === 'image' && backgroundImage) {
          return new Promise((res) => {
            const bgImg = new window.Image();
            bgImg.src = backgroundImage;
            bgImg.onload = () => {
              ctx.drawImage(bgImg, 0, 0, canvas.width, canvas.height);
              res();
            };
            bgImg.onerror = () => {
              ctx.fillStyle = '#333';
              ctx.fillRect(0, 0, canvas.width, canvas.height);
              res();
            };
          });
        } else {
          const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
          
          if (backgroundType === 'custom') {
            gradient.addColorStop(0, customColor1);
            gradient.addColorStop(1, customColor2);
          } else {
            const colors = selectedGradient.match(/#[a-fA-F0-9]{6}/g);
            if (colors && colors.length >= 2) {
              gradient.addColorStop(0, colors[0]);
              gradient.addColorStop(1, colors[1]);
            }
          }
          
          ctx.fillStyle = gradient;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          return Promise.resolve();
        }
      };

      drawBackground().then(() => {
        const scaledScreenWidth = device.screenWidth * deviceScale;
        const scaledScreenHeight = device.screenHeight * deviceScale;
        const screenX = (canvas.width - scaledScreenWidth) / 2;
        
        let screenY;
        if (devicePosition === 'top') {
          screenY = deviceTopMargin;
        } else if (devicePosition === 'bottom') {
          screenY = canvas.height - scaledScreenHeight - deviceBottomMargin;
        } else {
          screenY = (canvas.height - scaledScreenHeight) / 2;
        }

        // رسم إطار الجهاز
        if (showDeviceFrame) {
          ctx.save();
          if (enableAdvancedShadow) {
            ctx.shadowColor = `${shadowColor}${Math.round(shadowOpacity * 255).toString(16).padStart(2, '0')}`;
            ctx.shadowBlur = shadowBlur;
            ctx.shadowOffsetX = shadowOffsetX;
            ctx.shadowOffsetY = shadowOffsetY;
          } else {
            ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
            ctx.shadowBlur = 40;
            ctx.shadowOffsetY = 20;
          }
          
          ctx.fillStyle = '#1a1a1a';
          if (device.cornerRadius > 0) {
            drawRoundedRect(ctx, screenX - 10, screenY - 10, scaledScreenWidth + 20, scaledScreenHeight + 20, device.cornerRadius * deviceScale);
          } else {
            ctx.fillRect(screenX - 10, screenY - 10, scaledScreenWidth + 20, scaledScreenHeight + 20);
          }
          ctx.restore();
        }

        // رسم الصورة
        ctx.save();
        if (device.cornerRadius > 0 && showDeviceFrame) {
          drawRoundedRectPath(ctx, screenX, screenY, scaledScreenWidth, scaledScreenHeight, (device.cornerRadius - 5) * deviceScale);
          ctx.clip();
        }
        
        const img = new window.Image();
        img.src = image;
        img.onload = () => {
          const imgAspect = img.width / img.height;
          const screenAspect = scaledScreenWidth / scaledScreenHeight;
          
          let drawWidth, drawHeight, drawX, drawY;
          
          if (imgAspect > screenAspect) {
            drawHeight = scaledScreenHeight;
            drawWidth = drawHeight * imgAspect;
            drawX = screenX - (drawWidth - scaledScreenWidth) / 2;
            drawY = screenY;
          } else {
            drawWidth = scaledScreenWidth;
            drawHeight = drawWidth / imgAspect;
            drawX = screenX;
            drawY = screenY - (drawHeight - scaledScreenHeight) / 2;
          }
          
          ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
          ctx.restore();

          // رسم النص
          if (showText && (titleText || descriptionText)) {
            const sizes = getFontSize(device.type);
            const weight = getFontWeight();
            
            let textY;
            if (textPosition === 'top') {
              textY = textTopPadding;
            } else if (textPosition === 'bottom') {
              textY = canvas.height - textBottomPadding;
            } else if (textPosition === 'above-device') {
              textY = screenY - sizes.title - 40;
              if (textY < textTopPadding) textY = textTopPadding;
            } else if (textPosition === 'below-device') {
              textY = screenY + scaledScreenHeight + textBottomPadding;
            }

            // تأثيرات النص
            ctx.textAlign = 'center';
            
            // رسم العنوان
            if (titleText) {
              ctx.font = `${weight} ${sizes.title}px '${fontFamily}', -apple-system, Arial`;
              
              // توهج
              if (textGlowEnabled) {
                ctx.save();
                ctx.shadowColor = textGlowColor;
                ctx.shadowBlur = 20;
                ctx.fillStyle = textGlowColor;
                ctx.fillText(titleText, canvas.width / 2, textY);
                ctx.restore();
              }
              
              // ظل النص
              if (textShadowEnabled) {
                ctx.save();
                ctx.shadowColor = textShadowColor;
                ctx.shadowBlur = textShadowBlur;
                ctx.shadowOffsetX = 2;
                ctx.shadowOffsetY = 2;
              }
              
              // حدود النص
              if (textStrokeEnabled) {
                ctx.strokeStyle = textStrokeColor;
                ctx.lineWidth = textStrokeWidth;
                ctx.strokeText(titleText, canvas.width / 2, textY);
              }
              
              ctx.fillStyle = textColor;
              ctx.fillText(titleText, canvas.width / 2, textY);
              
              if (textShadowEnabled) ctx.restore();
            }
            
            // رسم الوصف
            if (descriptionText) {
              ctx.font = `${weight} ${sizes.description}px '${fontFamily}', -apple-system, Arial`;
              const descY = titleText ? textY + sizes.title + 20 : textY;
              
              if (textGlowEnabled) {
                ctx.save();
                ctx.shadowColor = textGlowColor;
                ctx.shadowBlur = 15;
                ctx.fillStyle = textGlowColor;
                wrapText(ctx, descriptionText, canvas.width / 2, descY, canvas.width - 100, sizes.description + 10);
                ctx.restore();
              }
              
              if (textShadowEnabled) {
                ctx.save();
                ctx.shadowColor = textShadowColor;
                ctx.shadowBlur = textShadowBlur;
                ctx.shadowOffsetX = 2;
                ctx.shadowOffsetY = 2;
              }
              
              if (textStrokeEnabled) {
                ctx.strokeStyle = textStrokeColor;
                ctx.lineWidth = textStrokeWidth;
              }
              
              ctx.fillStyle = textColor;
              wrapText(ctx, descriptionText, canvas.width / 2, descY, canvas.width - 100, sizes.description + 10);
              
              if (textShadowEnabled) ctx.restore();
            }
          }
          
          resolve();
        };
        
        img.onerror = () => resolve();
      });
    });
  }, [backgroundType, selectedGradient, customColor1, customColor2, backgroundImage, textColor, showText, deviceScale, textPosition, devicePosition, showDeviceFrame, textTopPadding, textBottomPadding, deviceTopMargin, deviceBottomMargin, enableAdvancedShadow, shadowBlur, shadowOffsetX, shadowOffsetY, shadowOpacity, shadowColor, getFontSize, getFontWeight, fontFamily, textShadowEnabled, textShadowBlur, textShadowColor, textStrokeEnabled, textStrokeWidth, textStrokeColor, textGlowEnabled, textGlowColor]);

  // رسم المعاينة
  useEffect(() => {
    const canvas = canvasRef.current;
    let currentImageData, currentDevice;
    
    if (activeDeviceTab === 'iPhone' && iphoneImages[currentIphoneIndex]) {
      currentImageData = iphoneImages[currentIphoneIndex];
      currentDevice = selectedIphone;
    } else if (activeDeviceTab === 'iPad' && ipadImages[currentIpadIndex]) {
      currentImageData = ipadImages[currentIpadIndex];
      currentDevice = selectedIpad;
    } else if (activeDeviceTab === 'Watch' && watchImages[currentWatchIndex]) {
      currentImageData = watchImages[currentWatchIndex];
      currentDevice = selectedWatch;
    }
    
    if (currentImageData && currentDevice) {
      drawMockup(canvas, currentImageData, currentDevice);
    }
  }, [activeDeviceTab, iphoneImages, ipadImages, watchImages, currentIphoneIndex, currentIpadIndex, currentWatchIndex, selectedIphone, selectedIpad, selectedWatch, drawMockup]);

  // معالجة رفع الصور
  const handleImageUpload = (files, type) => {
    const imageFiles = Array.from(files).filter(file => file.type.startsWith('image/'));
    
    imageFiles.forEach(file => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const newImageData = { image: event.target.result, title: '', description: '' };
        if (type === 'iPhone') {
          setIphoneImages(prev => [...prev, newImageData]);
        } else if (type === 'iPad') {
          setIpadImages(prev => [...prev, newImageData]);
        } else if (type === 'Watch') {
          setWatchImages(prev => [...prev, newImageData]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  // رفع صورة خلفية
  const handleBackgroundImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setBackgroundImage(event.target.result);
        setBackgroundType('image');
      };
      reader.readAsDataURL(file);
    }
  };

  // حذف صورة
  const removeImage = (type, index) => {
    if (type === 'iPhone') {
      setIphoneImages(prev => prev.filter((_, i) => i !== index));
      if (currentIphoneIndex >= iphoneImages.length - 1) {
        setCurrentIphoneIndex(Math.max(0, iphoneImages.length - 2));
      }
    } else if (type === 'iPad') {
      setIpadImages(prev => prev.filter((_, i) => i !== index));
      if (currentIpadIndex >= ipadImages.length - 1) {
        setCurrentIpadIndex(Math.max(0, ipadImages.length - 2));
      }
    } else if (type === 'Watch') {
      setWatchImages(prev => prev.filter((_, i) => i !== index));
      if (currentWatchIndex >= watchImages.length - 1) {
        setCurrentWatchIndex(Math.max(0, watchImages.length - 2));
      }
    }
  };

  // تصدير صورة واحدة
  const exportSingleImage = async (imageData, deviceKey, index) => {
    const tempCanvas = document.createElement('canvas');
    await drawMockup(tempCanvas, imageData, deviceKey);
    
    const formatMap = { png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp' };
    const format = formatMap[exportFormat] || 'image/png';
    
    const prefix = appName.trim() ? `${appName.trim()}-` : '';
    const link = document.createElement('a');
    link.download = `${prefix}${deviceKey.replace(/\s+/g, '-')}-${index + 1}.${exportFormat}`;
    link.href = tempCanvas.toDataURL(format, exportQuality);
    link.click();
  };

  // تصدير ZIP
  const exportAsZip = async () => {
    setIsExporting(true);
    
    try {
      // تحميل JSZip
      const JSZip = (await import('https://cdn.jsdelivr.net/npm/jszip@3.10.1/+esm')).default;
      const zip = new JSZip();
      
      const prefix = appName.trim() ? `${appName.trim()}-` : '';
      
      // إضافة صور iPhone
      if (exportIphone && iphoneImages.length > 0) {
        const folder = zip.folder('iPhone');
        for (let i = 0; i < iphoneImages.length; i++) {
          const tempCanvas = document.createElement('canvas');
          await drawMockup(tempCanvas, iphoneImages[i], selectedIphone);
          const data = tempCanvas.toDataURL(`image/${exportFormat}`, exportQuality).split(',')[1];
          folder.file(`${prefix}${selectedIphone}-${i + 1}.${exportFormat}`, data, { base64: true });
        }
      }
      
      // إضافة صور iPad
      if (exportIpad && ipadImages.length > 0) {
        const folder = zip.folder('iPad');
        for (let i = 0; i < ipadImages.length; i++) {
          const tempCanvas = document.createElement('canvas');
          await drawMockup(tempCanvas, ipadImages[i], selectedIpad);
          const data = tempCanvas.toDataURL(`image/${exportFormat}`, exportQuality).split(',')[1];
          folder.file(`${prefix}${selectedIpad}-${i + 1}.${exportFormat}`, data, { base64: true });
        }
      }
      
      // إضافة صور Watch
      if (exportWatch && watchImages.length > 0) {
        const folder = zip.folder('Watch');
        for (let i = 0; i < watchImages.length; i++) {
          const tempCanvas = document.createElement('canvas');
          await drawMockup(tempCanvas, watchImages[i], selectedWatch);
          const data = tempCanvas.toDataURL(`image/${exportFormat}`, exportQuality).split(',')[1];
          folder.file(`${prefix}${selectedWatch}-${i + 1}.${exportFormat}`, data, { base64: true });
        }
      }
      
      // تحميل الملف
      const content = await zip.generateAsync({ type: 'blob' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(content);
      link.download = `${prefix}screenshots.zip`;
      link.click();
      
    } catch (error) {
      console.error('Error creating ZIP:', error);
      alert('حدث خطأ في إنشاء ملف ZIP');
    } finally {
      setIsExporting(false);
    }
  };

  // تصدير جميع الصور
  const exportAllImages = async () => {
    setIsExporting(true);
    
    try {
      const exportTasks = [];
      
      if (exportIphone && iphoneImages.length > 0) {
        iphoneImages.forEach((imgData, idx) => {
          exportTasks.push({ imageData: imgData, device: selectedIphone, index: idx });
        });
      }
      
      if (exportIpad && ipadImages.length > 0) {
        ipadImages.forEach((imgData, idx) => {
          exportTasks.push({ imageData: imgData, device: selectedIpad, index: idx });
        });
      }
      
      if (exportWatch && watchImages.length > 0) {
        watchImages.forEach((imgData, idx) => {
          exportTasks.push({ imageData: imgData, device: selectedWatch, index: idx });
        });
      }
      
      for (let i = 0; i < exportTasks.length; i++) {
        const task = exportTasks[i];
        await exportSingleImage(task.imageData, task.device, task.index);
        await new Promise(resolve => setTimeout(resolve, 300));
      }
    } finally {
      setIsExporting(false);
    }
  };

  // تصدير الصورة الحالية
  const exportCurrentImage = async () => {
    let currentImageData, currentDevice;
    
    if (activeDeviceTab === 'iPhone' && iphoneImages[currentIphoneIndex]) {
      currentImageData = iphoneImages[currentIphoneIndex];
      currentDevice = selectedIphone;
    } else if (activeDeviceTab === 'iPad' && ipadImages[currentIpadIndex]) {
      currentImageData = ipadImages[currentIpadIndex];
      currentDevice = selectedIpad;
    } else if (activeDeviceTab === 'Watch' && watchImages[currentWatchIndex]) {
      currentImageData = watchImages[currentWatchIndex];
      currentDevice = selectedWatch;
    }
    
    if (currentImageData && currentDevice) {
      const currentIndex = activeDeviceTab === 'iPhone' ? currentIphoneIndex : 
                          activeDeviceTab === 'iPad' ? currentIpadIndex : currentWatchIndex;
      await exportSingleImage(currentImageData, currentDevice, currentIndex);
    }
  };

  const getTotalExportCount = () => {
    let total = 0;
    if (exportIphone) total += iphoneImages.length;
    if (exportIpad) total += ipadImages.length;
    if (exportWatch) total += watchImages.length;
    return total;
  };

  // مكون رفع الصور
  const ImageUploadSection = ({ type, images, currentIndex, setCurrentIndex, inputRef, selectedDevice, setSelectedDevice }) => {
    const Icon = type === 'iPhone' ? Smartphone : type === 'iPad' ? Tablet : Watch;
    
    return (
      <div className="bg-gray-800 rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-semibold flex items-center gap-2">
            <Icon className="w-5 h-5" />
            {type} ({images.length})
          </h4>
          <button onClick={() => inputRef.current?.click()} className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-sm">
            إضافة
          </button>
        </div>
        
        <input type="file" ref={inputRef} onChange={(e) => handleImageUpload(e.target.files, type)} accept="image/*" multiple className="hidden" />
        
        <select value={selectedDevice} onChange={(e) => setSelectedDevice(e.target.value)} className="w-full bg-gray-700 text-white p-2 rounded mb-3 text-sm">
          {Object.entries(DEVICE_SPECS).filter(([_, value]) => value.type === type).map(([key, value]) => (
            <option key={key} value={key}>{value.displayName}</option>
          ))}
        </select>
        
        {images.length > 0 ? (
          <div className="grid grid-cols-3 gap-2 max-h-32 overflow-y-auto">
            {images.map((imgData, index) => (
              <div
                key={index}
                className={`relative group cursor-pointer rounded overflow-hidden border-2 ${currentIndex === index ? 'border-blue-500' : 'border-transparent'}`}
                onClick={() => { setCurrentIndex(index); setActiveDeviceTab(type); }}
              >
                <img src={imgData.image} alt={`${type} ${index + 1}`} className="w-full h-16 object-cover" />
                <button
                  onClick={(e) => { e.stopPropagation(); removeImage(type, index); }}
                  className="absolute top-1 right-1 bg-red-500 rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-3 h-3" />
                </button>
                {(imgData.title || imgData.description) && (
                  <div className="absolute top-1 left-1 bg-green-500 rounded-full w-4 h-4 flex items-center justify-center" title="يحتوي على نص">
                    <Type className="w-2 h-2" />
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-sm text-center py-4">لا توجد صور</p>
        )}
      </div>
    );
  };

  const hasAnyImages = iphoneImages.length > 0 || ipadImages.length > 0 || watchImages.length > 0;
  const getCurrentImages = () => {
    if (activeDeviceTab === 'iPhone') return iphoneImages;
    if (activeDeviceTab === 'iPad') return ipadImages;
    return watchImages;
  };
  const currentImageData = getCurrentImageData();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white p-4 md:p-8" dir="rtl">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold mb-2">أداة Screenshots للآب ستور 📱</h1>
          <p className="text-gray-400">صمم screenshots احترافية لـ iPhone و iPad و Apple Watch</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* القسم الأيسر */}
          <div className="lg:col-span-1 space-y-4">
            {/* Tabs */}
            <div className="bg-gray-800 rounded-lg p-2">
              <div className="grid grid-cols-5 gap-1">
                {[
                  { id: 'images', label: '📷', title: 'الصور' },
                  { id: 'text', label: '✏️', title: 'النص' },
                  { id: 'style', label: '🎨', title: 'التصميم' },
                  { id: 'presets', label: '💾', title: 'الأنماط' },
                  { id: 'export', label: '📤', title: 'التصدير' }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-2 px-1 rounded text-sm transition-all ${activeTab === tab.id ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
                    title={tab.title}
                  >
                    <span className="text-lg">{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Tab الصور */}
            {activeTab === 'images' && (
              <div className="space-y-4">
                <ImageUploadSection type="iPhone" images={iphoneImages} currentIndex={currentIphoneIndex} setCurrentIndex={setCurrentIphoneIndex} inputRef={iphoneInputRef} selectedDevice={selectedIphone} setSelectedDevice={setSelectedIphone} />
                <ImageUploadSection type="iPad" images={ipadImages} currentIndex={currentIpadIndex} setCurrentIndex={setCurrentIpadIndex} inputRef={ipadInputRef} selectedDevice={selectedIpad} setSelectedDevice={setSelectedIpad} />
                <ImageUploadSection type="Watch" images={watchImages} currentIndex={currentWatchIndex} setCurrentIndex={setCurrentWatchIndex} inputRef={watchInputRef} selectedDevice={selectedWatch} setSelectedDevice={setSelectedWatch} />
              </div>
            )}

            {/* Tab النص */}
            {activeTab === 'text' && (
              <div className="space-y-4">
                <div className="bg-gray-800 rounded-lg p-4 space-y-4">
                  <h3 className="font-semibold flex items-center gap-2">
                    <Type className="w-5 h-5" />
                    نص الصورة الحالية
                  </h3>
                  
                  {currentImageData.image ? (
                    <>
                      <p className="text-xs text-blue-400">
                        📷 {activeDeviceTab} - صورة {activeDeviceTab === 'iPhone' ? currentIphoneIndex + 1 : activeDeviceTab === 'iPad' ? currentIpadIndex + 1 : currentWatchIndex + 1}
                      </p>
                      
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" checked={showText} onChange={(e) => setShowText(e.target.checked)} className="w-4 h-4" />
                        <span>عرض النص</span>
                      </label>

                      {showText && (
                        <>
                          <div>
                            <label className="block text-sm mb-1">العنوان</label>
                            <input type="text" value={currentImageData.title || ''} onChange={(e) => updateCurrentImageText('title', e.target.value)} placeholder="عنوان مميز" className="w-full bg-gray-700 text-white p-2 rounded border border-gray-600 focus:border-blue-500" />
                          </div>

                          <div>
                            <label className="block text-sm mb-1">الوصف</label>
                            <textarea value={currentImageData.description || ''} onChange={(e) => updateCurrentImageText('description', e.target.value)} placeholder="وصف قصير" rows="2" className="w-full bg-gray-700 text-white p-2 rounded border border-gray-600 focus:border-blue-500 resize-none" />
                          </div>

                          {/* أزرار نسخ النص */}
                          <div className="flex gap-2">
                            <button onClick={copyTextToAllSameType} className="flex-1 bg-purple-600 hover:bg-purple-700 py-2 rounded text-sm flex items-center justify-center gap-1">
                              <Copy className="w-4 h-4" />
                              نسخ لـ {activeDeviceTab}
                            </button>
                            <button onClick={copyTextToAll} className="flex-1 bg-green-600 hover:bg-green-700 py-2 rounded text-sm flex items-center justify-center gap-1">
                              <Copy className="w-4 h-4" />
                              نسخ للكل
                            </button>
                          </div>

                          <div className="flex gap-2">
                            <div className="flex-1">
                              <label className="block text-sm mb-1">لون النص</label>
                              <input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} className="w-full h-10 rounded cursor-pointer" />
                            </div>
                            <div className="flex-1">
                              <label className="block text-sm mb-1">موضع النص</label>
                              <select value={textPosition} onChange={(e) => setTextPosition(e.target.value)} className="w-full bg-gray-700 p-2 rounded">
                                <option value="top">أعلى</option>
                                <option value="above-device">فوق الجهاز</option>
                                <option value="below-device">تحت الجهاز</option>
                                <option value="bottom">أسفل</option>
                              </select>
                            </div>
                          </div>

                          <div className="grid grid-cols-3 gap-2">
                            <div>
                              <label className="block text-sm mb-1">الحجم</label>
                              <select value={fontSize} onChange={(e) => setFontSize(e.target.value)} className="w-full bg-gray-700 p-2 rounded text-sm">
                                <option value="small">صغير</option>
                                <option value="medium">متوسط</option>
                                <option value="large">كبير</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-sm mb-1">السمك</label>
                              <select value={fontWeight} onChange={(e) => setFontWeight(e.target.value)} className="w-full bg-gray-700 p-2 rounded text-sm">
                                <option value="light">رفيع</option>
                                <option value="normal">عادي</option>
                                <option value="bold">عريض</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-sm mb-1">الخط</label>
                              <select value={fontFamily} onChange={(e) => setFontFamily(e.target.value)} className="w-full bg-gray-700 p-2 rounded text-sm">
                                {ARABIC_FONTS.map(font => (
                                  <option key={font.value} value={font.value}>{font.displayName.split(' ')[0]}</option>
                                ))}
                              </select>
                            </div>
                          </div>

                          {/* تأثيرات النص */}
                          <div className="border-t border-gray-700 pt-4">
                            <h4 className="text-sm font-semibold mb-3">✨ تأثيرات النص</h4>
                            
                            <div className="space-y-3">
                              <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" checked={textShadowEnabled} onChange={(e) => setTextShadowEnabled(e.target.checked)} className="w-4 h-4" />
                                <span className="text-sm">ظل النص</span>
                                {textShadowEnabled && (
                                  <input type="color" value={textShadowColor} onChange={(e) => setTextShadowColor(e.target.value)} className="w-6 h-6 rounded cursor-pointer mr-auto" />
                                )}
                              </label>
                              
                              <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" checked={textStrokeEnabled} onChange={(e) => setTextStrokeEnabled(e.target.checked)} className="w-4 h-4" />
                                <span className="text-sm">حدود النص</span>
                                {textStrokeEnabled && (
                                  <input type="color" value={textStrokeColor} onChange={(e) => setTextStrokeColor(e.target.value)} className="w-6 h-6 rounded cursor-pointer mr-auto" />
                                )}
                              </label>
                              
                              <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" checked={textGlowEnabled} onChange={(e) => setTextGlowEnabled(e.target.checked)} className="w-4 h-4" />
                                <span className="text-sm">توهج النص</span>
                                {textGlowEnabled && (
                                  <input type="color" value={textGlowColor} onChange={(e) => setTextGlowColor(e.target.value)} className="w-6 h-6 rounded cursor-pointer mr-auto" />
                                )}
                              </label>
                            </div>
                          </div>
                        </>
                      )}
                    </>
                  ) : (
                    <p className="text-gray-400 text-center py-8">أضف صورة أولاً من قسم الصور 📷</p>
                  )}
                </div>

                {/* قوالب النصوص */}
                <div className="bg-gray-800 rounded-lg p-4">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Sparkles className="w-5 h-5" />
                    قوالب نصوص جاهزة
                  </h3>
                  <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
                    {TEXT_TEMPLATES.map((template, index) => (
                      <button
                        key={index}
                        onClick={() => applyTextTemplate(template)}
                        disabled={!currentImageData.image}
                        className="bg-gray-700 hover:bg-gray-600 disabled:opacity-50 p-2 rounded text-right text-sm"
                      >
                        <div className="font-semibold truncate">{template.title}</div>
                        <div className="text-xs text-gray-400 truncate">{template.description}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Tab التصميم */}
            {activeTab === 'style' && (
              <div className="space-y-4">
                {/* الخلفية */}
                <div className="bg-gray-800 rounded-lg p-4">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Palette className="w-5 h-5" />
                    الخلفية
                  </h3>
                  
                  <div className="flex gap-2 mb-3">
                    <button onClick={() => setBackgroundType('gradient')} className={`flex-1 py-2 rounded text-sm ${backgroundType === 'gradient' ? 'bg-blue-600' : 'bg-gray-700'}`}>
                      تدرجات
                    </button>
                    <button onClick={() => setBackgroundType('custom')} className={`flex-1 py-2 rounded text-sm ${backgroundType === 'custom' ? 'bg-blue-600' : 'bg-gray-700'}`}>
                      مخصص
                    </button>
                    <button onClick={() => bgImageInputRef.current?.click()} className={`flex-1 py-2 rounded text-sm ${backgroundType === 'image' ? 'bg-blue-600' : 'bg-gray-700'}`}>
                      صورة
                    </button>
                  </div>
                  
                  <input type="file" ref={bgImageInputRef} onChange={handleBackgroundImageUpload} accept="image/*" className="hidden" />
                  
                  {backgroundType === 'gradient' && (
                    <div className="grid grid-cols-4 gap-2 max-h-40 overflow-y-auto">
                      {GRADIENTS.map((gradient, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedGradient(gradient.value)}
                          className={`h-10 rounded transition-all ${selectedGradient === gradient.value ? 'ring-2 ring-blue-500 scale-105' : 'hover:scale-105'}`}
                          style={{ background: gradient.value }}
                          title={gradient.name}
                        />
                      ))}
                    </div>
                  )}
                  
                  {backgroundType === 'custom' && (
                    <div className="flex gap-4">
                      <div className="flex-1">
                        <label className="block text-sm mb-1">اللون الأول</label>
                        <input type="color" value={customColor1} onChange={(e) => setCustomColor1(e.target.value)} className="w-full h-12 rounded cursor-pointer" />
                      </div>
                      <div className="flex-1">
                        <label className="block text-sm mb-1">اللون الثاني</label>
                        <input type="color" value={customColor2} onChange={(e) => setCustomColor2(e.target.value)} className="w-full h-12 rounded cursor-pointer" />
                      </div>
                    </div>
                  )}
                  
                  {backgroundType === 'image' && backgroundImage && (
                    <div className="relative">
                      <img src={backgroundImage} alt="خلفية" className="w-full h-24 object-cover rounded" />
                      <button onClick={() => { setBackgroundImage(null); setBackgroundType('gradient'); }} className="absolute top-1 right-1 bg-red-500 p-1 rounded">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                {/* الجهاز */}
                <div className="bg-gray-800 rounded-lg p-4 space-y-4">
                  <h3 className="font-semibold flex items-center gap-2">
                    <Minimize2 className="w-5 h-5" />
                    الجهاز
                  </h3>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>الحجم</span>
                      <span>{Math.round(deviceScale * 100)}%</span>
                    </div>
                    <input type="range" min="0.5" max="1" step="0.05" value={deviceScale} onChange={(e) => setDeviceScale(parseFloat(e.target.value))} className="w-full" />
                  </div>

                  <div>
                    <label className="block text-sm mb-2">موضع الجهاز</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { key: 'top', icon: ArrowUp, label: 'أعلى' },
                        { key: 'center', icon: AlignCenter, label: 'وسط' },
                        { key: 'bottom', icon: ArrowDown, label: 'أسفل' }
                      ].map(pos => (
                        <button key={pos.key} onClick={() => setDevicePosition(pos.key)} className={`p-2 rounded flex flex-col items-center gap-1 ${devicePosition === pos.key ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}>
                          <pos.icon className="w-4 h-4" />
                          <span className="text-xs">{pos.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={showDeviceFrame} onChange={(e) => setShowDeviceFrame(e.target.checked)} className="w-4 h-4" />
                    <span>إطار الجهاز</span>
                  </label>
                </div>
              </div>
            )}

            {/* Tab الأنماط */}
            {activeTab === 'presets' && (
              <div className="bg-gray-800 rounded-lg p-4 space-y-4">
                <h3 className="font-semibold flex items-center gap-2">
                  <Settings2 className="w-5 h-5" />
                  الأنماط المحفوظة
                </h3>
                
                {/* حفظ نمط جديد */}
                <div className="flex gap-2">
                  <input type="text" value={presetName} onChange={(e) => setPresetName(e.target.value)} placeholder="اسم النمط" className="flex-1 bg-gray-700 text-white p-2 rounded border border-gray-600" />
                  <button onClick={savePreset} disabled={!presetName.trim()} className="bg-green-600 hover:bg-green-700 disabled:bg-gray-600 px-4 py-2 rounded flex items-center gap-1">
                    <Save className="w-4 h-4" />
                  </button>
                </div>
                
                {/* قائمة الأنماط */}
                {savedPresets.length > 0 ? (
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {savedPresets.map(preset => (
                      <div key={preset.id} className="bg-gray-700 p-3 rounded flex items-center justify-between">
                        <span>{preset.name}</span>
                        <div className="flex gap-2">
                          <button onClick={() => loadPreset(preset)} className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-sm flex items-center gap-1">
                            <FolderOpen className="w-4 h-4" />
                            تحميل
                          </button>
                          <button onClick={() => deletePreset(preset.id)} className="bg-red-600 hover:bg-red-700 px-2 py-1 rounded">
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-400 text-center py-8">لا توجد أنماط محفوظة</p>
                )}
              </div>
            )}

            {/* Tab التصدير */}
            {activeTab === 'export' && (
              <div className="bg-gray-800 rounded-lg p-4 space-y-4">
                <h3 className="font-semibold flex items-center gap-2">
                  <FileImage className="w-5 h-5" />
                  خيارات التصدير
                </h3>

                {/* اسم التطبيق */}
                <div>
                  <label className="block text-sm mb-1">اسم التطبيق (اختياري)</label>
                  <input type="text" value={appName} onChange={(e) => setAppName(e.target.value)} placeholder="اسم التطبيق" className="w-full bg-gray-700 text-white p-2 rounded border border-gray-600" />
                  <p className="text-xs text-gray-400 mt-1">سيضاف للاسم: {appName || 'App'}-iPhone-1.png</p>
                </div>

                <div>
                  <label className="block text-sm mb-2">الأجهزة المطلوبة</label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={exportIphone} onChange={(e) => setExportIphone(e.target.checked)} className="w-4 h-4" />
                      <Smartphone className="w-4 h-4" />
                      <span>iPhone ({iphoneImages.length})</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={exportIpad} onChange={(e) => setExportIpad(e.target.checked)} className="w-4 h-4" />
                      <Tablet className="w-4 h-4" />
                      <span>iPad ({ipadImages.length})</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={exportWatch} onChange={(e) => setExportWatch(e.target.checked)} className="w-4 h-4" />
                      <Watch className="w-4 h-4" />
                      <span>Apple Watch ({watchImages.length})</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-2">صيغة الملف</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['png', 'jpg', 'webp'].map(format => (
                      <button key={format} onClick={() => setExportFormat(format)} className={`p-2 rounded uppercase text-sm ${exportFormat === format ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}>
                        {format}
                      </button>
                    ))}
                  </div>
                </div>

                {exportFormat !== 'png' && (
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>الجودة</span>
                      <span>{Math.round(exportQuality * 100)}%</span>
                    </div>
                    <input type="range" min="0.1" max="1" step="0.1" value={exportQuality} onChange={(e) => setExportQuality(parseFloat(e.target.value))} className="w-full" />
                  </div>
                )}

                <div className="pt-2 space-y-2">
                  <button onClick={exportCurrentImage} disabled={!hasAnyImages || getCurrentImages().length === 0} className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed py-3 rounded flex items-center justify-center gap-2">
                    <Download className="w-5 h-5" />
                    تصدير الصورة الحالية
                  </button>
                  
                  <button onClick={exportAllImages} disabled={getTotalExportCount() === 0 || isExporting} className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed py-3 rounded flex items-center justify-center gap-2">
                    <Download className="w-5 h-5" />
                    {isExporting ? 'جاري التصدير...' : `تصدير الكل (${getTotalExportCount()})`}
                  </button>
                  
                  <button onClick={exportAsZip} disabled={getTotalExportCount() === 0 || isExporting} className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed py-3 rounded flex items-center justify-center gap-2">
                    <Archive className="w-5 h-5" />
                    تصدير كـ ZIP
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* القسم الأيمن - المعاينة */}
          <div className="lg:col-span-2">
            <div className="bg-gray-800 rounded-lg p-4 sticky top-4">
              {/* Tabs الأجهزة */}
              <div className="flex gap-2 mb-4">
                {[
                  { id: 'iPhone', icon: Smartphone, count: iphoneImages.length },
                  { id: 'iPad', icon: Tablet, count: ipadImages.length },
                  { id: 'Watch', icon: Watch, count: watchImages.length }
                ].map(device => (
                  <button
                    key={device.id}
                    onClick={() => setActiveDeviceTab(device.id)}
                    className={`flex-1 py-2 rounded flex items-center justify-center gap-2 ${activeDeviceTab === device.id ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
                  >
                    <device.icon className="w-4 h-4" />
                    <span>{device.id}</span>
                    {device.count > 0 && <span className="bg-gray-600 px-2 py-0.5 rounded-full text-xs">{device.count}</span>}
                  </button>
                ))}
              </div>

              {/* المعاينة */}
              <div className="bg-gray-700 rounded-lg p-4 flex items-center justify-center min-h-[500px]">
                {getCurrentImages().length > 0 ? (
                  <canvas ref={canvasRef} className="max-w-full max-h-[600px] h-auto rounded-lg shadow-2xl" />
                ) : (
                  <div className="text-center text-gray-400">
                    <Image className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-xl">لا توجد صور {activeDeviceTab}</p>
                    <p className="text-sm mt-2">أضف صور من قسم الصور</p>
                  </div>
                )}
              </div>

              {/* التنقل */}
              {getCurrentImages().length > 1 && (
                <div className="flex items-center justify-center gap-4 mt-4">
                  <button
                    onClick={() => {
                      if (activeDeviceTab === 'iPhone') setCurrentIphoneIndex(prev => Math.max(0, prev - 1));
                      else if (activeDeviceTab === 'iPad') setCurrentIpadIndex(prev => Math.max(0, prev - 1));
                      else setCurrentWatchIndex(prev => Math.max(0, prev - 1));
                    }}
                    className="bg-gray-700 hover:bg-gray-600 p-2 rounded"
                  >
                    →
                  </button>
                  <span className="text-gray-400">
                    {(activeDeviceTab === 'iPhone' ? currentIphoneIndex : activeDeviceTab === 'iPad' ? currentIpadIndex : currentWatchIndex) + 1} / {getCurrentImages().length}
                  </span>
                  <button
                    onClick={() => {
                      if (activeDeviceTab === 'iPhone') setCurrentIphoneIndex(prev => Math.min(iphoneImages.length - 1, prev + 1));
                      else if (activeDeviceTab === 'iPad') setCurrentIpadIndex(prev => Math.min(ipadImages.length - 1, prev + 1));
                      else setCurrentWatchIndex(prev => Math.min(watchImages.length - 1, prev + 1));
                    }}
                    className="bg-gray-700 hover:bg-gray-600 p-2 rounded"
                  >
                    ←
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}