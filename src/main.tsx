import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// Optional error tracking using the bundled Sentry SDK.
if ((import.meta as any).env?.VITE_SENTRY_DSN) {
  try {
    // Lazy-load Sentry to avoid bundling it when not configured
    const { init } = await import('@sentry/browser');
    init({ dsn: (import.meta as any).env.VITE_SENTRY_DSN });
  } catch (e) {
    // ignore if import fails in environments where Sentry isn't available
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
