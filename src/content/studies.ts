import * as hydro from './studies/hydroshift-us.md';
import * as flood from './studies/floodshift.md';

export const studies = [
  { slug: 'hydroshift-us', ...hydro.frontmatter, Content: hydro.Content },
  { slug: 'floodshift', ...flood.frontmatter, Content: flood.Content },
];
export const doi = 'https://doi.org/10.1007/s11270-026-09412-5';
