import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    this.setState({ error, errorInfo });
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white flex items-center justify-center p-4" dir="rtl">
          <div className="bg-gray-800 rounded-lg p-8 max-w-2xl w-full">
            <div className="text-center mb-6">
              <div className="text-6xl mb-4">⚠️</div>
              <h1 className="text-3xl font-bold mb-2">حدث خطأ غير متوقع</h1>
              <p className="text-gray-400">نعتذر عن هذا الإزعاج</p>
            </div>

            {this.state.error && (
              <div className="bg-gray-900 rounded p-4 mb-6 overflow-auto">
                <p className="text-sm text-red-400 font-mono">
                  {this.state.error.toString()}
                </p>
                {this.state.errorInfo && (
                  <details className="mt-2">
                    <summary className="cursor-pointer text-gray-400 text-sm">
                      تفاصيل تقنية
                    </summary>
                    <pre className="text-xs text-gray-500 mt-2 overflow-auto">
                      {this.state.errorInfo.componentStack}
                    </pre>
                  </details>
                )}
              </div>
            )}

            <div className="flex gap-4">
              <button
                onClick={this.handleReset}
                className="flex-1 bg-blue-600 hover:bg-blue-700 py-3 rounded font-semibold transition-colors"
              >
                إعادة تحميل الصفحة
              </button>
              <button
                onClick={() => window.location.href = '/'}
                className="flex-1 bg-gray-700 hover:bg-gray-600 py-3 rounded font-semibold transition-colors"
              >
                العودة للرئيسية
              </button>
            </div>

            <div className="mt-6 text-center text-sm text-gray-500">
              <p>إذا استمرت المشكلة، حاول تحديث المتصفح أو مسح الذاكرة المؤقتة</p>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
