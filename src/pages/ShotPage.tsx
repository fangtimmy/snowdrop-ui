import { useParams } from 'react-router-dom';
import { ExamplePlate } from '../docs/examples';
import { sectionById } from '../sections';

/**
 * The address `scripts/shots.ts` opens: a section's first example alone on the
 * page colour, at the 3:2 size the cards use. It exists only so the thumbnails
 * can be produced from the real components; nothing links here.
 */
export default function ShotPage() {
  const { id = '' } = useParams();
  return (
    <div className="shot-page">
      <ExamplePlate id={id} block={Boolean(sectionById(id)?.block)} />
    </div>
  );
}
