export const BOOK_STATE_EVENT = 'portfolio:book-state';

export type BookScenePhase = 'closed' | 'opening' | 'open';

export type BookSceneState = {
  phase: BookScenePhase;
  progress: number;
};

// Keep the latest value outside React so the WebGL scene can pick it up even
// if its Three.js chunk finishes loading after the book has already opened.
let current: BookSceneState = { phase: 'closed', progress: 0 };

export function publishBookState(state: BookSceneState) {
  current = state;
  window.dispatchEvent(
    new CustomEvent<BookSceneState>(BOOK_STATE_EVENT, { detail: state }),
  );
}

export function getBookState(): BookSceneState {
  return current;
}
