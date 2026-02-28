import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getPost } from '../store';
import { BlogPost } from '../types';
import { formatDate } from '../utils';
import { ArrowLeft, Edit3 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { motion } from 'motion/react';

export default function Post() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    if (id) {
      const existingPost = getPost(id);
      if (existingPost) {
        setPost(existingPost);
      } else {
        navigate('/');
      }
    }
  }, [id, navigate]);

  if (!post) return null;

  return (
    <motion.article 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto"
    >
      <div className="flex items-center justify-between mb-12">
        <Link 
          to="/"
          className="flex items-center gap-2 text-stone-500 hover:text-stone-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to posts</span>
        </Link>
        
        <Link
          to={`/edit/${post.id}`}
          className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border border-stone-200 hover:bg-stone-50 transition-colors"
        >
          <Edit3 className="w-4 h-4" />
          <span>Edit Post</span>
        </Link>
      </div>

      <header className="mb-12 text-center">
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="text-sm text-stone-500 font-medium tracking-wide uppercase">
            {formatDate(post.createdAt)}
          </span>
          {!post.published && (
            <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-medium">
              Draft
            </span>
          )}
        </div>
        
        <h1 className="text-5xl font-serif font-medium text-stone-900 mb-6 leading-tight">
          {post.title || 'Untitled Post'}
        </h1>
        
        <div className="flex items-center justify-center gap-2">
          {post.tags.map(tag => (
            <span key={tag} className="px-3 py-1 bg-stone-100 text-stone-600 rounded-full text-xs font-medium">
              {tag}
            </span>
          ))}
        </div>
      </header>

      <div className="prose prose-stone prose-lg max-w-none prose-headings:font-serif prose-headings:font-medium prose-a:text-stone-900 prose-a:underline-offset-4 hover:prose-a:text-stone-600">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>
    </motion.article>
  );
}
