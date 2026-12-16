import { Section } from './sections/parts';
import { SECTIONS } from './sections';
import Examples from './docs/examples';
import GalleryIndex from './pages/GalleryIndex';
import './pages/gallery.css';

export default function Gallery() {
  return (
    <main className="page">
      <header className="masthead">
        <h1>组件总览</h1>
      </header>
      <GalleryIndex />
      {SECTIONS.map(({ id, title, note }) => (
        <Section key={id} id={id} title={title} note={note}>
          <Examples id={id} limit={1} head={false} />
        </Section>
      ))}
    </main>
  );
}
