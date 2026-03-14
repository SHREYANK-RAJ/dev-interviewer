import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchTopics } from '../store/topicsSlice';

export function TopicsPage() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { topics, loading } = useAppSelector((state) => state.topics);

  useEffect(() => {
    dispatch(fetchTopics());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            {t('topics.title')}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            {t('topics.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topics.map((topic) => (
            <Link key={topic.id} to={`/topics/${topic.slug}`}>
              <Card
                hover
                className="p-6 h-full"
                style={{
                  borderTop: `4px solid ${topic.color}`,
                }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-5xl">{topic.icon}</span>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {topic.name}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {topic.question_count} {t('topics.questions')}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
                </div>
                <p className="text-gray-600 dark:text-gray-400">
                  {topic.description}
                </p>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
