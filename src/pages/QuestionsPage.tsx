import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchQuestionsByTopic, setSortBy } from '../store/questionsSlice';
import type { SortOption } from '../types';

export function QuestionsPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { questions, loading, sortBy } = useAppSelector((state) => state.questions);
  const { topics } = useAppSelector((state) => state.topics);
  const [currentTopic, setCurrentTopic] = useState<typeof topics[0] | null>(null);

  useEffect(() => {
    const topic = topics.find((t) => t.slug === slug);
    if (topic) {
      setCurrentTopic(topic);
      dispatch(fetchQuestionsByTopic({ topicId: topic.id, sortBy }));
    }
  }, [slug, topics, sortBy, dispatch]);

  const handleSortChange = (newSort: SortOption) => {
    dispatch(setSortBy(newSort));
    if (currentTopic) {
      dispatch(fetchQuestionsByTopic({ topicId: currentTopic.id, sortBy: newSort }));
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!currentTopic) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600 dark:text-gray-400">Topic not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <span className="text-6xl">{currentTopic.icon}</span>
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                {currentTopic.name}
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                {currentTopic.description}
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
            {t('questions.title')}
          </h2>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {t('questions.sortBy')}:
            </span>
            <Button
              variant={sortBy === 'most-voted' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => handleSortChange('most-voted')}
            >
              {t('questions.mostVoted')}
            </Button>
            <Button
              variant={sortBy === 'newest' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => handleSortChange('newest')}
            >
              {t('questions.newest')}
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          {questions.length === 0 ? (
            <Card className="p-8 text-center">
              <p className="text-gray-600 dark:text-gray-400">
                {t('questions.noQuestions')}
              </p>
            </Card>
          ) : (
            questions.map((question) => (
              <Link key={question.id} to={`/questions/${question.id}`}>
                <Card hover className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex flex-col items-center space-y-1 pt-1">
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-700">
                        <ArrowUp className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                      </div>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">
                        {question.vote_count}
                      </span>
                    </div>

                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 transition-colors">
                        {question.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                        {question.description}
                      </p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-500">
                        <span className="flex items-center space-x-1">
                          <MessageCircle className="w-4 h-4" />
                          <span>{question.view_count} views</span>
                        </span>
                        <span>
                          {new Date(question.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <Button size="sm">
                      {t('questions.viewDetails')}
                    </Button>
                  </div>
                </Card>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
