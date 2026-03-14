import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowUp, ArrowDown, Eye, MessageCircle } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchQuestionById, voteQuestion } from '../store/questionsSlice';
import { supabase } from '../lib/supabase';
import type { Comment } from '../types';

export function QuestionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { currentQuestion, loading } = useAppSelector((state) => state.questions);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [voterId] = useState(() => {
    let id = localStorage.getItem('voterId');
    if (!id) {
      id = Math.random().toString(36).substring(7);
      localStorage.setItem('voterId', id);
    }
    return id;
  });

  useEffect(() => {
    if (id) {
      dispatch(fetchQuestionById(id));
      loadComments();
    }
  }, [id, dispatch]);

  const loadComments = async () => {
    if (!id) return;
    const { data } = await supabase
      .from('comments')
      .select('*')
      .eq('question_id', id)
      .order('created_at', { ascending: false });
    if (data) setComments(data);
  };

  const handleVote = (voteType: 'up' | 'down') => {
    if (id) {
      dispatch(voteQuestion({ questionId: id, voteType, voterId }));
    }
  };

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !newComment.trim() || !authorName.trim()) return;

    const { error } = await supabase
      .from('comments')
      .insert({
        question_id: id,
        author_name: authorName,
        content: newComment,
      });

    if (!error) {
      setNewComment('');
      loadComments();
    }
  };

  if (loading || !currentQuestion) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Card className="p-8 mb-8">
          <div className="flex items-start space-x-6">
            <div className="flex flex-col items-center space-y-2">
              <button
                onClick={() => handleVote('up')}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <ArrowUp className="w-6 h-6 text-gray-600 dark:text-gray-400" />
              </button>
              <span className="text-2xl font-bold text-gray-900 dark:text-white">
                {currentQuestion.vote_count}
              </span>
              <button
                onClick={() => handleVote('down')}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <ArrowDown className="w-6 h-6 text-gray-600 dark:text-gray-400" />
              </button>
            </div>

            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                {currentQuestion.title}
              </h1>

              <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 mb-6">
                <span className="flex items-center space-x-1">
                  <Eye className="w-4 h-4" />
                  <span>{currentQuestion.view_count} {t('questionDetail.views')}</span>
                </span>
                <span>
                  {new Date(currentQuestion.created_at).toLocaleDateString()}
                </span>
              </div>

              <div className="prose dark:prose-invert max-w-none mb-6">
                <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                  {currentQuestion.description}
                </p>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-600 p-6 rounded-lg">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {t('questionDetail.answer')}
                </h2>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                  {currentQuestion.answer}
                </p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center space-x-2">
            <MessageCircle className="w-6 h-6" />
            <span>{t('questionDetail.discussion')}</span>
          </h2>

          <form onSubmit={handleSubmitComment} className="mb-8">
            <input
              type="text"
              placeholder="Your name"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              className="w-full px-4 py-2 mb-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
            <textarea
              placeholder={t('questionDetail.addComment')}
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              required
            />
            <div className="mt-3">
              <Button type="submit">
                {t('questionDetail.submitComment')}
              </Button>
            </div>
          </form>

          <div className="space-y-4">
            {comments.length === 0 ? (
              <p className="text-gray-600 dark:text-gray-400 text-center py-8">
                {t('questionDetail.noComments')}
              </p>
            ) : (
              comments.map((comment) => (
                <div
                  key={comment.id}
                  className="border-l-2 border-gray-200 dark:border-gray-700 pl-4 py-2"
                >
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {comment.author_name}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {new Date(comment.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300">
                    {comment.content}
                  </p>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
