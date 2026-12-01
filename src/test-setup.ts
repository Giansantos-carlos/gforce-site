import '@testing-library/jest-dom/vitest'

// jsdom doesn't implement ResizeObserver; stub it for components that use it
// (e.g. RoadmapCategoryDiagram recomputing connector lines on layout change).
class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}

globalThis.ResizeObserver = ResizeObserverStub as unknown as typeof ResizeObserver
