import { Component, type ErrorInfo, type ReactNode } from 'react';
import { extractFriendlyFirestoreMessage } from '../lib/firestoreError';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: extractFriendlyFirestoreMessage(error),
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Application ErrorBoundary caught:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-canvas px-5 py-16 text-ink">
          <div className="w-full max-w-md rounded-lg border border-hairline bg-surface p-8 text-center">
            <h1 className="font-display text-2xl font-semibold tracking-tight text-ink">
              Terjadi Gangguan Sementara
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, message: '' });
                window.location.reload();
              }}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-md bg-accent-solid px-5 py-2.5 text-sm font-medium text-accent-contrast transition-colors duration-150 hover:bg-accent-hover"
            >
              Muat Ulang Halaman
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
