import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Code2, Github, Twitter, Linkedin } from 'lucide-react';

export function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Code2 className="w-8 h-8 text-blue-400" />
              <span className="text-xl font-bold text-white">Dev Interviewer</span>
            </div>
            <p className="text-gray-400 mb-4">{t('footer.tagline')}</p>
            <div className="flex space-x-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/topics" className="hover:text-white transition-colors">
                  {t('nav.topics')}
                </Link>
              </li>
              <li>
                <Link to="/tips" className="hover:text-white transition-colors">
                  {t('nav.tips')}
                </Link>
              </li>
              <li>
                <Link to="/add-question" className="hover:text-white transition-colors">
                  {t('nav.addQuestion')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">{t('footer.community')}</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/topics" className="hover:text-white transition-colors">
                  {t('footer.contribute')}
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  {t('footer.about')}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>
            &copy; {currentYear} Dev Interviewer. {t('footer.rights')}.
          </p>
        </div>
      </div>
    </footer>
  );
}
