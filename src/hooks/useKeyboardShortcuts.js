import { useEffect } from 'react';

export const useKeyboardShortcuts = (callbacks) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ctrl/Cmd + S: حفظ
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        callbacks.onSave?.();
      }

      // Ctrl/Cmd + E: تصدير
      if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
        e.preventDefault();
        callbacks.onExport?.();
      }

      // Arrow Right: الصورة التالية
      if (e.key === 'ArrowRight' && !e.target.matches('input, textarea')) {
        e.preventDefault();
        callbacks.onNext?.();
      }

      // Arrow Left: الصورة السابقة
      if (e.key === 'ArrowLeft' && !e.target.matches('input, textarea')) {
        e.preventDefault();
        callbacks.onPrevious?.();
      }

      // Ctrl/Cmd + Z: تراجع (للمستقبل)
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
        e.preventDefault();
        callbacks.onUndo?.();
      }

      // Ctrl/Cmd + Shift + Z: إعادة (للمستقبل)
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'z') {
        e.preventDefault();
        callbacks.onRedo?.();
      }

      // Delete: حذف الصورة الحالية
      if (e.key === 'Delete' && !e.target.matches('input, textarea')) {
        e.preventDefault();
        callbacks.onDelete?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [callbacks]);
};
