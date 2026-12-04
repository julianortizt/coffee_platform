import '@testing-library/jest-dom';

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: () => ({
    matches: false,
    media: '',
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
});

Object.defineProperty(window, 'navigator', {
  writable: true,
  value: {
    userAgent: 'node.js',
    language: 'es-ES',
    languages: ['es-ES', 'es'],
    onLine: true,
    cookieEnabled: true,
    plugins: [],
    maxTouchPoints: 0,
    clipboard: { readText: () => Promise.resolve(''), writeText: () => Promise.resolve() },
    activeElement: null,
  },
});
