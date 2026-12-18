import { useLocation } from 'react-router-dom';
import GalleryIndex from './pages/GalleryIndex';
import './pages/gallery.css';

/**
 * The index of everything, as pictures.
 *
 * This page used to also print every section's demo below the cards. With
 * sixty-odd sections and more than one example each, that mounted hundreds of
 * components — with their open panels and popovers — to render a list nobody
 * read past, and the first click on the page competed with all of it. The card
 * wall is the index; a card opens the one page that has the examples and the
 * code.
 */
export default function Gallery() {
  const templates = useLocation().pathname === '/templates';
  return (
    <main className="page">
      <header className="masthead">
        <h1>{templates ? '模板总览' : '组件总览'}</h1>
      </header>
      <GalleryIndex templates={templates} />
    </main>
  );
}
