import { GitHubIcon } from './icons/GitHubIcon';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-white/10 py-8 px-6">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-400">
        <p>&copy; {currentYear} Juho</p>
        <a
          href="https://github.com/jmhupanen"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 hover:text-white transition-colors duration-200"
        >
          <GitHubIcon />
          GitHub
        </a>
      </div>
    </footer>
  );
};

export default Footer;
