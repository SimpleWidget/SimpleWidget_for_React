import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';

// jsdom does not implement the object url api. Every call has to return a
// different url, or a list of files ends up with duplicate keys.
if (typeof URL.createObjectURL !== 'function') {
  let counter = 0;
  Object.defineProperty(URL, 'createObjectURL', {
    value: vi.fn(() => `blob:simplewidget/mock-${counter++}`),
    writable: true,
  });
}
if (typeof URL.revokeObjectURL !== 'function') {
  Object.defineProperty(URL, 'revokeObjectURL', {
    value: vi.fn(),
    writable: true,
  });
}

// jsdom does not implement the canvas api.
HTMLCanvasElement.prototype.getContext = vi.fn(() => null) as never;

// jsdom does not implement scrolling.
window.scrollTo = vi.fn() as never;
Element.prototype.scrollTo = vi.fn() as never;
