import JSZip from 'jszip';

// تصدير صورة واحدة
export const exportSingleImage = async (canvas, deviceKey, index, exportFormat, exportQuality, appName = '') => {
  const formatMap = { png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp' };
  const format = formatMap[exportFormat] || 'image/png';

  const prefix = appName.trim() ? `${appName.trim()}-` : '';
  const link = document.createElement('a');
  link.download = `${prefix}${deviceKey.replace(/\s+/g, '-')}-${index + 1}.${exportFormat}`;
  link.href = canvas.toDataURL(format, exportQuality);
  link.click();
};

// تصدير كـ ZIP
export const exportAsZip = async (images, exportFormat, exportQuality, appName, drawMockup) => {
  const zip = new JSZip();
  const prefix = appName.trim() ? `${appName.trim()}-` : '';

  // إضافة الصور لكل جهاز
  for (const [deviceType, deviceData] of Object.entries(images)) {
    if (deviceData.images.length > 0) {
      const folder = zip.folder(deviceType);

      for (let i = 0; i < deviceData.images.length; i++) {
        const tempCanvas = document.createElement('canvas');
        await drawMockup(tempCanvas, deviceData.images[i], deviceData.selectedDevice);
        const data = tempCanvas.toDataURL(`image/${exportFormat}`, exportQuality).split(',')[1];
        folder.file(`${prefix}${deviceData.selectedDevice}-${i + 1}.${exportFormat}`, data, { base64: true });
      }
    }
  }

  // تحميل الملف
  const content = await zip.generateAsync({ type: 'blob' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(content);
  link.download = `${prefix}screenshots.zip`;
  link.click();
};
