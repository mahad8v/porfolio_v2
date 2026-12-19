import FitScreen from '@/components/layout/FitScreen';
import Book from '@/components/book/Book';
import BookAtmosphere from '@/components/three/BookAtmosphere';

export default function Home() {
  return (
    <>
      <BookAtmosphere />
      <FitScreen><Book /></FitScreen>
    </>
  );
}
