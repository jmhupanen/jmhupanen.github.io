import BlinkingCursor from './BlinkingCursor';
import { GitHubIcon } from './icons/GitHubIcon';

const About = () => {
  return (
    <section className="w-full max-w-3xl mx-auto px-6 pt-24 pb-16 text-center animate-fade-in-up">
      <h1
        className="text-5xl sm:text-6xl font-bold tracking-tight text-white mb-4"
        style={{ fontFamily: 'var(--font-terminal)' }}
      >
        juho
        <BlinkingCursor />
      </h1>
      <p className="text-xl sm:text-2xl text-blue-400 font-medium mb-6">
        Software Engineer
      </p>
      <p className="text-lg text-gray-300 leading-relaxed max-w-xl mx-auto mb-8">
        I build tools and applications with modern technologies. Check out some
        of my work below.
      </p>
      <div className="flex justify-center gap-4">
        <a
          href="https://github.com/jmhupanen"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors duration-200"
          aria-label="GitHub Profile"
        >
          <GitHubIcon className="w-5 h-5" />
          GitHub
        </a>
      </div>
    </section>
  );
};

export default About;
