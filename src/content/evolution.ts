// Year-by-year path for the home page's scroll scene. Every line is drawn
// from projects.ts and profile.ts; edit those facts first, then this.

export type Era = {
  year: string;
  title: string;
  story: string;
  /** Work from that year, as named elsewhere on the site. */
  work: string[];
  /** Tools picked up or leaned on that year (names match brandIcons.ts). */
  tools: string[];
};

export const eras: Era[] = [
  {
    year: '2021',
    title: 'First full-stack builds',
    story:
      'A construction-progress platform for a property appraisal company, end to end in Vue.js and Node.js, for 200+ active users. Then PHP features on a real estate management system.',
    work: ['Freelance', 'Resolute Management Services'],
    tools: ['Vue.js', 'Node.js', 'Express', 'PHP', 'MySQL'],
  },
  {
    year: '2022',
    title: 'Maps, kiosks and client work',
    story:
      'Joined Forviz. Indoor maps with shortest-path wayfinding for malls and kiosks, a dealer map, a quotation service on AWS Lambda, and a feature UI for a browser game.',
    work: [
      'Indoor Maps and Wayfinding Kiosks',
      'A.P. Honda',
      'BMW Leasing Thailand',
      'Torn City',
    ],
    tools: [
      'React',
      'Three.js',
      'Google Maps',
      'Next.js',
      'Laravel',
      'AWS Lambda',
    ],
  },
  {
    year: '2023',
    title: 'Back offices that run buildings',
    story:
      'Admin consoles for residential projects: dashboards across many projects, resident chat, content tools, and Go and gRPC services behind them.',
    work: ['Property Management Back Office', 'Visitor and Parking Access'],
    tools: [
      'React-admin',
      'MUI',
      'Sendbird',
      'Firebase Cloud Messaging',
      'Go (Echo)',
      'PostgreSQL',
    ],
  },
  {
    year: '2024',
    title: 'Correct numbers, at scale',
    story:
      'Mostly backend on a parts-pricing system: batch jobs over hundreds of thousands of records, transactions and concurrency checks, and a report that went from 46 seconds to 6.',
    work: ['Parts Pricing and Approval System', 'Resident App on LINE'],
    tools: ['NestJS', 'TypeORM', 'MySQL', 'Jest', 'LINE LIFF', 'Next.js'],
  },
  {
    year: '2025',
    title: 'Content, search and motion',
    story:
      'A trilingual luxury property site with map search on a headless CMS, and a launch site built around scroll-driven storytelling.',
    work: ['Luxury Property Website', 'Condominium Launch Website', 'Themis'],
    tools: ['Strapi', 'Google Maps', 'GSAP', 'Motion', 'React 19', 'Docker'],
  },
  {
    year: '2026',
    title: 'Regulated, document-heavy flows',
    story:
      'Frontend lead on a state utility’s grid-access portal: long validated wizards, digital signatures, PDF tooling, and Go services when the screen needed them.',
    work: ['Grid Access Platform', 'SDO'],
    tools: [
      'Next.js 16',
      'Tailwind CSS 4',
      'Redux Toolkit',
      'Keycloak',
      'Go (Echo)',
      'TypeScript',
    ],
  },
];

/** Titles held, for the sliding roles strip. */
export const roles = [
  // 'Frontend Engineer',
  'Web Developer',
  'Frontend Developer',
  'Full-Stack Developer',
];
