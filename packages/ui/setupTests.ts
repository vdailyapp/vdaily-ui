import '@testing-library/jest-dom';
import 'regenerator-runtime/runtime';
import { vi } from 'vitest';

// jsdom does not implement these browser APIs
class ObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
vi.stubGlobal('IntersectionObserver', ObserverStub);
vi.stubGlobal('ResizeObserver', ObserverStub);
vi.stubGlobal(
  'matchMedia',
  (query: string) => ({ matches: false, media: query, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent: () => false }),
);
