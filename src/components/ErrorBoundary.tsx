import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
  };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application ErrorBoundary caught an error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F7F5F0] text-[#231F20] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#FAF9F5] border border-[#231F20]/15 rounded-sm p-8 text-center space-y-4">
            <p className="text-xs font-medium tracking-[0.14em] text-[#3A4F41]">
              PARTNER IN THINKING
            </p>
            <h1 className="font-editorial text-2xl font-semibold text-[#231F20]">
              일시적인 오류가 발생했습니다.
            </h1>
            <p className="text-sm leading-[1.65] text-[#4A4442]">
              페이지를 새로고침하거나 잠시 후 다시 시도해 주세요.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-2 px-6 py-2.5 text-sm font-medium bg-[#231F20] text-[#F7F5F0] hover:bg-[#3A4F41] transition-colors rounded-sm cursor-pointer"
            >
              페이지 새로고침
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
