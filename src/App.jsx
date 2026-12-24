import { BrowserRouter } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import ErrorBoundary from "./components/ErrorBoundary";
import AppRouter from "./routes/AppRouter";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <ErrorBoundary>
          <AppRouter />
        </ErrorBoundary>
      </BrowserRouter>
    </MotionConfig>
  );
}
