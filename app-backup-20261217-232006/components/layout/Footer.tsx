import { spreads } from '@/components/spreads';
import type { Go } from '@/types';

export default function Footer({ page, go }: { page: number; go: Go }) {
  return (
      <footer className="flex flex-wrap items-center justify-between gap-4 py-9 text-[#d3d6c4]">
        <div className="flex items-center gap-4"><em className="font-serif text-[28px]">Let’s talk.</em><a href="mailto:maya@example.com">maya@example.com</a></div>
        <div className="flex gap-6">
          <button onClick={() => go(page - 1)} disabled={page === 0} className="disabled:opacity-30">← Previous page</button>
          <button onClick={() => go(page + 1)} disabled={page === spreads.length - 1} className="disabled:opacity-30">Next page →</button>
        </div>
        <div className="flex gap-6"><a href="#">LinkedIn ↗</a><a href="#">Are.na ↗</a></div>
      </footer>
  );
}
