import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// In the Base44 sandbox the app is served through a proxy that rewrites the
// Host header, so the dev server has to accept those hostnames explicitly.
// Shared config keeps Vite's default host checking everywhere else.
const previewMode = process.env.BASE44_PREVIEW_MODE === '1';
const previewHosts = previewMode
  ? [
      process.env.BASE44_PUBLIC_HOST_SUFFIX && `3000-${process.env.BASE44_PUBLIC_HOST_SUFFIX}`,
      process.env.BASE44_SANDBOX_HOST_DOMAIN && `.${process.env.BASE44_SANDBOX_HOST_DOMAIN}`,
    ].filter(Boolean)
  : [];

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    allowedHosts: previewHosts.length > 0 ? previewHosts : undefined,
  },
});
