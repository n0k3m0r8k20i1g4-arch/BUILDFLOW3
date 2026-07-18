"use client";

import { Component, type ReactNode } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

interface FallbackProps {
  title: string;
  body: string;
  resetLabel: string;
  onReset: () => void;
}

function DefaultFallback({ title, body, resetLabel, onReset }: FallbackProps) {
  return (
    <div className="error-boundary" role="alert">
      <p className="error-boundary__title">{title}</p>
      <p className="error-boundary__body">{body}</p>
      <button type="button" onClick={onReset}>
        {resetLabel}
      </button>
    </div>
  );
}

interface BoundaryClassProps extends FallbackProps {
  children: ReactNode;
}

interface BoundaryClassState {
  hasError: boolean;
}

/**
 * The actual error boundary — React only supports these as class
 * components (there is no hook equivalent as of React 18/19). Kept as a
 * small, presentation-agnostic primitive: all translated strings are
 * passed in as props by the `ErrorBoundary` wrapper below, so this class
 * itself never needs to know about `useLanguage()` (which, being a hook,
 * it structurally couldn't call anyway).
 */
class ErrorBoundaryClass extends Component<BoundaryClassProps, BoundaryClassState> {
  state: BoundaryClassState = { hasError: false };

  static getDerivedStateFromError(): BoundaryClassState {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    // eslint-disable-next-line no-console
    console.error("[ErrorBoundary]", error);
  }

  handleReset = () => {
    this.setState({ hasError: false });
    this.props.onReset();
  };

  render() {
    if (this.state.hasError) {
      return (
        <DefaultFallback
          title={this.props.title}
          body={this.props.body}
          resetLabel={this.props.resetLabel}
          onReset={this.handleReset}
        />
      );
    }
    return this.props.children;
  }
}

interface ErrorBoundaryProps {
  children: ReactNode;
  /** Called after the boundary resets its own error state — use this to also reset whatever app state led to the crash. */
  onReset?: () => void;
}

/**
 * Wraps `children` in a real error boundary: if anything below it throws
 * during render (e.g. a malformed `GeneratedSite` from a future provider
 * edge case), this shows a translated, dismissable fallback instead of
 * white-screening the whole app. Currently used around `PreviewPanel` —
 * see Hero.tsx.
 */
export function ErrorBoundary({ children, onReset }: ErrorBoundaryProps) {
  const { t } = useLanguage();

  return (
    <ErrorBoundaryClass
      title={t("error_boundary_title")}
      body={t("error_boundary_body")}
      resetLabel={t("error_boundary_reset")}
      onReset={onReset ?? (() => {})}
    >
      {children}
    </ErrorBoundaryClass>
  );
}
