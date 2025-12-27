import { useCallback } from 'react';
import { DEVICE_SPECS } from '../constants/devices';
import { drawBackground, drawRoundedRect, drawRoundedRectPath, wrapText } from '../utils/canvas';

export const useCanvasDrawing = (settings) => {
  const {
    backgroundType,
    selectedGradient,
    customColor1,
    customColor2,
    backgroundImage,
    textColor,
    showText,
    deviceScale,
    textPosition,
    devicePosition,
    showDeviceFrame,
    textTopPadding,
    textBottomPadding,
    deviceTopMargin,
    deviceBottomMargin,
    enableAdvancedShadow,
    shadowBlur,
    shadowOffsetX,
    shadowOffsetY,
    shadowOpacity,
    shadowColor,
    fontSize,
    fontWeight,
    fontFamily,
    textShadowEnabled,
    textShadowBlur,
    textShadowColor,
    textStrokeEnabled,
    textStrokeWidth,
    textStrokeColor,
    textGlowEnabled,
    textGlowColor
  } = settings;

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

  const drawMockup = useCallback((canvas, imageData, deviceKey) => {
    if (!canvas || !imageData || !imageData.image) return Promise.resolve();

    const { image, title: titleText, description: descriptionText } = imageData;

    return new Promise((resolve) => {
      const ctx = canvas.getContext('2d');
      const device = DEVICE_SPECS[deviceKey];

      canvas.width = device.width;
      canvas.height = device.height;

      drawBackground(ctx, canvas, backgroundType, backgroundImage, customColor1, customColor2, selectedGradient).then(() => {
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

            ctx.textAlign = 'center';

            // رسم العنوان
            if (titleText) {
              ctx.font = `${weight} ${sizes.title}px '${fontFamily}', -apple-system, Arial`;

              if (textGlowEnabled) {
                ctx.save();
                ctx.shadowColor = textGlowColor;
                ctx.shadowBlur = 20;
                ctx.fillStyle = textGlowColor;
                ctx.fillText(titleText, canvas.width / 2, textY);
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
  }, [
    backgroundType, selectedGradient, customColor1, customColor2, backgroundImage,
    textColor, showText, deviceScale, textPosition, devicePosition, showDeviceFrame,
    textTopPadding, textBottomPadding, deviceTopMargin, deviceBottomMargin,
    enableAdvancedShadow, shadowBlur, shadowOffsetX, shadowOffsetY, shadowOpacity, shadowColor,
    getFontSize, getFontWeight, fontFamily, textShadowEnabled, textShadowBlur, textShadowColor,
    textStrokeEnabled, textStrokeWidth, textStrokeColor, textGlowEnabled, textGlowColor
  ]);

  return { drawMockup };
};
