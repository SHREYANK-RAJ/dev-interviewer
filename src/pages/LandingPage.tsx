import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { BookOpen, Users, TrendingUp } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchTopics } from '../store/topicsSlice';

export function LandingPage() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { topics } = useAppSelector((state) => state.topics);

  useEffect(() => {
    dispatch(fetchTopics());
  }, [dispatch]);

  const featuredTopics = topics.slice(0, 6);

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800 text-white py-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
            {t('landing.hero.title')}
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-blue-100 leading-relaxed max-w-3xl mx-auto">
            {t('landing.hero.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/topics">
              <Button size="lg" className="w-full sm:w-auto">
                {t('landing.hero.exploreBtn')}
              </Button>
            </Link>
            <Link to="/add-question">
              <Button variant="outline" size="lg" className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-blue-700">
                {t('landing.hero.contributeBtn')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
          {t('landing.howItWorks.title')}
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="p-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 mb-4">
              <BookOpen className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
              {t('landing.howItWorks.step1.title')}
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              {t('landing.howItWorks.step1.description')}
            </p>
          </Card>

          <Card className="p-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400 mb-4">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
              {t('landing.howItWorks.step2.title')}
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              {t('landing.howItWorks.step2.description')}
            </p>
          </Card>

          <Card className="p-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400 mb-4">
              <TrendingUp className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
              {t('landing.howItWorks.step3.title')}
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              {t('landing.howItWorks.step3.description')}
            </p>
          </Card>
        </div>
      </section>

      <section className="bg-gray-50 dark:bg-gray-800 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
            {t('landing.featured')}
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {featuredTopics.map((topic) => (
              <Link key={topic.id} to={`/topics/${topic.slug}`}>
                <Card hover className="p-6">
                  <div className="flex items-center space-x-4 mb-3">
                    <span className="text-4xl">{topic.icon}</span>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                        {topic.name}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {topic.question_count} {t('topics.questions')}
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {topic.description}
                  </p>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/topics">
              <Button size="lg">{t('landing.hero.exploreBtn')}</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
