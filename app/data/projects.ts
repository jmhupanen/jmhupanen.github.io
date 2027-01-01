import { Project } from '../types';

export const projects: Project[] = [
  {
    id: 1,
    title: 'TLDR',
    description:
      'Turn long URLs into short links. Optional YouTube shortcuts always point to the latest video from a chosen channel.',
    image: '/tldr-screenshot.webp',
    link: 'https://tldr.juho.page/',
    github: 'https://github.com/jmhupanen/tldr-url-shortener/',
    tags: [],
  },
  {
    id: 2,
    title: 'InstAnalyze',
    description:
      'Choose a photo and see which labels MobileNet v3 predicts, along with a confidence score for each. The image stays in your browser.',
    image: '/instanalyze-screenshot.webp',
    link: 'https://instanalyze.juho.page/',
    github: 'https://github.com/jmhupanen/instanalyze/',
    tags: [],
  },
  {
    id: 3,
    title: 'ASCII Art Generator',
    description:
      'Turn an image into ASCII art. Preview different character sets and colors, then copy the text or export an animated GIF.',
    image: '/ascii-screenshot.webp',
    link: 'https://juho.page/ascii-art-generator/',
    github: 'https://github.com/jmhupanen/ascii-art-generator/',
    tags: [],
  },
  {
    id: 4,
    title: 'You',
    description:
      'See what your browser reveals about your device and time zone, and where websites think you are based on your IP address.',
    image: '/you-screenshot.webp',
    link: 'https://juho.page/you/',
    github: 'https://github.com/jmhupanen/you/',
    tags: [],
  },
  {
    id: 5,
    title: 'Coffee Maker Timer',
    description:
      'An interactive 3D coffee timer. Choose how many cups to brew and watch the carafe fill as the timer counts down.',
    image: '/coffee-maker-timer-screenshot.webp',
    link: 'https://juho.page/coffee-maker-timer/',
    github: 'https://github.com/jmhupanen/coffee-maker-timer/',
    tags: [],
  },
  {
    id: 6,
    title: 'Space',
    description:
      'Explore a 3D apartment and use the computer on the desk to browse this portfolio or play Freedoom.',
    image: '/space-screenshot.webp',
    imageClassName:
      'object-[50%_24%] origin-[50%_16%] max-[28rem]:transform-[scale(1.6)] md:transform-[scale(1.3)] lg:transform-[scale(1.6)]',
    link: 'https://juho.page/space/',
    github: 'https://github.com/jmhupanen/space/',
    tags: [],
  },
];
