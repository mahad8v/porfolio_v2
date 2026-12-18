import { line, mono } from './styles';

export default function Row({ a, b, top }: { a: string; b: string; top?: boolean }) {
  return (
  <div className={`flex justify-between ${mono} ${line} ${top ? 'border-b pb-3.5' : 'mt-auto border-t pt-4'}`}><span>{a}</span><span>{b}</span></div>
  );
}
