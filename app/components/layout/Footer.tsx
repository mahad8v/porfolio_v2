import { profile } from '@/data/profile';
import type { Go } from '@/types';

export default function Footer({ page, pageCount, go }: { page: number; pageCount: number; go: Go }) {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-4 py-9 text-[#d3d6c4]">
      <div className="flex items-center gap-4"><em className="font-serif text-[28px]">Let’s talk.</em><a href={`mailto:${profile.email}`}>{profile.email}</a></div>
      <div className="flex gap-6">
        <button onClick={() => go(page - 1)} disabled={page === 0} className="disabled:opacity-30">← Previous page</button>
        <button onClick={() => go(page + 1)} disabled={page === pageCount - 1} className="disabled:opacity-30">Next page →</button>
      </div>
      <div className="flex gap-6"><a href={profile.linkedin}>LinkedIn ↗</a><a href={profile.github}>GitHub ↗</a></div>
    </footer>
  );
}
