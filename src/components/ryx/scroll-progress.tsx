// Reading progress bar. Driven by the page's scroll timeline in CSS
// (`.scroll-progress` in globals.css), so it runs no JavaScript at all.
export function ScrollProgress() {
  return (
    <div
      aria-hidden="true"
      className="scroll-progress fixed top-0 left-0 right-0 h-[2px] bg-ig-green origin-left z-[200] pointer-events-none"
    />
  );
}
