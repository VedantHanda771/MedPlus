import {
  Component,
  Suspense,
  lazy,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Dna } from "lucide-react";
import type { Application } from "@splinetool/runtime";

// The Spline runtime is large, so it is loaded as its own chunk once the hero renders.
const Spline = lazy(() => import("@splinetool/react-spline"));

const SCENE_URL = "https://prod.spline.design/lLliP48IypBv6gTI/scene.splinecode";

type LoadStatus = "loading" | "ready" | "error";

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
  onError: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Spline re-throws scene load failures (offline, blocked CDN, no WebGL).
 * This boundary keeps the rest of the page usable and shows a friendly placeholder.
 */
class SplineErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.warn("The 3D scene could not be loaded:", error);
    this.props.onError();
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

const ModelFallback = () => (
  <div
    className="model-fallback"
    role="img"
    aria-label="Interactive 3D medical illustration is unavailable"
  >
    <span className="model-fallback__orb" aria-hidden="true">
      <Dna size={44} strokeWidth={1.7} />
    </span>
    <p className="model-fallback__title">3D preview unavailable</p>
    <p className="model-fallback__text">
      Check your internet connection and refresh the page to explore the interactive model.
    </p>
  </div>
);

const DnaViewer = () => {
  const [status, setStatus] = useState<LoadStatus>("loading");
  const containerRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<Application | null>(null);
  const isVisibleRef = useRef(true);

  // Pause the WebGL render loop while the hero is scrolled out of view.
  useEffect(() => {
    const element = containerRef.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
        const app = appRef.current;
        if (!app) return;

        try {
          if (entry.isIntersecting) app.play();
          else app.stop();
        } catch (error) {
          console.warn("Unable to toggle 3D playback:", error);
        }
      },
      { rootMargin: "120px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const handleLoad = (app: Application) => {
    appRef.current = app;
    setStatus("ready");

    if (!isVisibleRef.current) {
      try {
        app.stop();
      } catch (error) {
        console.warn("Unable to pause 3D playback:", error);
      }
    }
  };

  const handleError = () => {
    appRef.current = null;
    setStatus("error");
  };

  return (
    <div ref={containerRef} className="dna-viewer">
      <SplineErrorBoundary fallback={<ModelFallback />} onError={handleError}>
        <Suspense fallback={null}>
          <Spline className="dna-viewer__scene" scene={SCENE_URL} onLoad={handleLoad} />
        </Suspense>
      </SplineErrorBoundary>

      <div
        className={`dna-loading${status === "loading" ? "" : " is-hidden"}`}
        role="status"
        aria-live="polite"
        aria-hidden={status !== "loading"}
      >
        <span className="dna-loading__orb" aria-hidden="true">
          <span className="dna-loading__ring" />
          <span className="dna-loading__ring dna-loading__ring--two" />
          <Dna size={28} strokeWidth={1.8} />
        </span>
        <span className="dna-loading__label">Loading interactive 3D</span>
      </div>
    </div>
  );
};

export default DnaViewer;
