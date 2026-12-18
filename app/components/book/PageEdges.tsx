const STACK_BASE = 2;
const STACK_DEPTH = 9;

/**
 * Layered paper edges peeking out at the outer sides of the book. The left
 * stack grows with each spread turned from the right, while the right stack
 * shrinks, so the book always looks like it has pages left on either side.
 */
export default function PageEdges({
  progress,
  showLeft = true,
}: {
  progress: number;
  showLeft?: boolean;
}) {
  const p = Math.min(1, Math.max(0, progress));
  const left = STACK_BASE + p * STACK_DEPTH;
  const right = STACK_BASE + (1 - p) * STACK_DEPTH;

  return (
    <>
      {showLeft && (
        <span
          aria-hidden
          className="book-stack book-stack-left -z-10 hidden lg:block"
          style={{ width: `${left.toFixed(2)}px` }}
        />
      )}
      <span
        aria-hidden
        className="book-stack book-stack-right -z-10 hidden lg:block"
        style={{ width: `${right.toFixed(2)}px` }}
      />
    </>
  );
}
