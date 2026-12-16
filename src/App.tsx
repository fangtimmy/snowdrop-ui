import { Section } from './sections/parts';
import { SECTIONS } from './sections';
import GalleryIndex from './pages/GalleryIndex';
import './pages/gallery.css';

// Only the gallery needs every example. Load them in parallel on this route.
const demos = await Promise.all(SECTIONS.map(async (section) => ({
  ...section, Demo: (await section.load()).default,
})));

export default function Gallery() {
  return (
    <main className="page">
      <header className="masthead">
        <h1>组件总览</h1>
      </header>
      <GalleryIndex />
      {demos.map(({ id, title, note, Demo }) => (
        <Section key={id} id={id} title={title} note={note}>
          <Demo />
        </Section>
      ))}
    </main>
  );
}
