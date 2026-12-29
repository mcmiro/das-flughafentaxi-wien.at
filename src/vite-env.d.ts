/// <reference types="vite/client" />

interface Window {
  // provided by @iframe-resizer/child once the parent page has connected
  parentIframe?: { resize: () => void };
}
