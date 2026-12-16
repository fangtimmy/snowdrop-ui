/**
 * The specimen catalogue's machine-readable half.
 *
 * A specimen is the complete visual inventory of one component: every variant,
 * size, tone, shape and prop-driven state, laid out as a grid instead of a
 * handful of chosen scenes. The examples beside it stay the copyable recipes;
 * this is the catalogue a design system is reviewed from.
 *
 * `covers` is a contract, not a description: `tests/specimens.ts` reads the
 * listed stylesheets, collects every `data-*` value they style, and fails when
 * the specimen shows a value the CSS does not have, or omits one it does. A new
 * variant therefore cannot ship without a cell.
 */
export type SpecimenCoverage = {
  variant?: string[];
  size?: string[];
  tone?: string[];
  shape?: string[];
};

export type SpecimenManifest = {
  /** Matches the section id, so the catalogue lives on that component's page. */
  id: string;
  /** Stylesheets whose attribute values this specimen must cover. */
  css: string[];
  covers: SpecimenCoverage;
};

export const SPECIMENS: SpecimenManifest[] = [
  {
    id: 'buttons',
    css: ['styles/components/button.css'],
    covers: {
      variant: ['primary', 'secondary', 'outline', 'ghost', 'text', 'danger'],
      size: ['sm', 'lg', 'icon', 'icon-sm'],
      tone: ['accent', 'danger'],
    },
  },
  {
    id: 'choices',
    css: ['styles/components/choices.css'],
    covers: {},
  },
];

export const specimenManifest = (id: string) => SPECIMENS.find((entry) => entry.id === id);
