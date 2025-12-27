import React, { useRef } from 'react';
import { useDropzone } from 'react-dropzone';
import { Smartphone, Tablet, Watch, X, Type, Upload } from 'lucide-react';
import { DEVICE_SPECS } from '../constants/devices';

const ImageUpload = ({
  type,
  images,
  currentIndex,
  setCurrentIndex,
  selectedDevice,
  setSelectedDevice,
  onImagesAdd,
  onImageRemove,
  setActiveDeviceTab
}) => {
  const inputRef = useRef(null);

  const Icon = type === 'iPhone' ? Smartphone : type === 'iPad' ? Tablet : Watch;

  // معالجة رفع الصور
  const handleFilesUpload = (files) => {
    const imageFiles = files.filter(file => file.type.startsWith('image/'));

    const newImages = [];
    let processed = 0;

    imageFiles.forEach(file => {
      const reader = new FileReader();
      reader.onload = (event) => {
        newImages.push({ image: event.target.result, title: '', description: '' });
        processed++;

        if (processed === imageFiles.length) {
          onImagesAdd(newImages);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  // Drag & Drop
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: handleFilesUpload,
    accept: { 'image/*': ['.png', '.jpg', '.jpeg', '.webp', '.gif'] },
    noClick: true,
    noKeyboard: true
  });

  return (
    <div
      {...getRootProps()}
      className={`bg-gray-800 rounded-lg p-4 transition-all ${
        isDragActive ? 'ring-2 ring-blue-500 bg-gray-700' : ''
      }`}
    >
      <input {...getInputProps()} />

      <div className="flex items-center justify-between mb-3">
        <h4 className="font-semibold flex items-center gap-2">
          <Icon className="w-5 h-5" />
          {type} ({images.length})
        </h4>
        <button
          onClick={() => inputRef.current?.click()}
          className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-sm flex items-center gap-1 transition-colors"
        >
          <Upload className="w-4 h-4" />
          إضافة
        </button>
      </div>

      <input
        type="file"
        ref={inputRef}
        onChange={(e) => handleFilesUpload(Array.from(e.target.files))}
        accept="image/*"
        multiple
        className="hidden"
      />

      <select
        value={selectedDevice}
        onChange={(e) => setSelectedDevice(e.target.value)}
        className="w-full bg-gray-700 text-white p-2 rounded mb-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
      >
        {Object.entries(DEVICE_SPECS)
          .filter(([_, value]) => value.type === type)
          .map(([key, value]) => (
            <option key={key} value={key}>{value.displayName}</option>
          ))}
      </select>

      {isDragActive && (
        <div className="border-2 border-dashed border-blue-500 rounded p-4 mb-3 text-center">
          <Upload className="w-8 h-8 mx-auto mb-2 text-blue-500" />
          <p className="text-blue-400 text-sm">أفلت الصور هنا...</p>
        </div>
      )}

      {images.length > 0 ? (
        <div className="grid grid-cols-3 gap-2 max-h-32 overflow-y-auto">
          {images.map((imgData, index) => (
            <div
              key={index}
              className={`relative group cursor-pointer rounded overflow-hidden border-2 transition-all ${
                currentIndex === index ? 'border-blue-500 scale-105' : 'border-transparent hover:border-gray-600'
              }`}
              onClick={() => {
                setCurrentIndex(index);
                setActiveDeviceTab(type);
              }}
            >
              <img src={imgData.image} alt={`${type} ${index + 1}`} className="w-full h-16 object-cover" />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onImageRemove(index);
                }}
                className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-3 h-3" />
              </button>
              {(imgData.title || imgData.description) && (
                <div
                  className="absolute top-1 left-1 bg-green-500 rounded-full w-4 h-4 flex items-center justify-center"
                  title="يحتوي على نص"
                >
                  <Type className="w-2 h-2" />
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="border-2 border-dashed border-gray-600 rounded p-6 text-center">
          <Icon className="w-10 h-10 mx-auto mb-2 text-gray-500" />
          <p className="text-gray-500 text-sm">لا توجد صور</p>
          <p className="text-gray-600 text-xs mt-1">اسحب الصور هنا أو انقر "إضافة"</p>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
