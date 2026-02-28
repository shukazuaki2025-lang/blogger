import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getPosts, deletePost } from '../store';
import { BlogPost } from '../types';
import { formatDate } from '../utils';
import { Trash2, Edit3, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Home() {
  const [posts, setPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    setPosts(getPosts().sort((a, b) => b.createdAt - a.createdAt));
  }, []);

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (confirm('Are you sure you want to delete this post?')) {
      deletePost(id);
      setPosts(posts.filter(p => p.id !== id));
    }
  };

  if (posts.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-serif text-stone-800 mb-4">No posts yet</h2>
        <p className="text-stone-500 mb-8">Start writing your first blog post today.</p>
        <Link 
          to="/new" 
          className="inline-flex items-center gap-2 bg-stone-900 text-white px-6 py-3 rounded-full font-medium hover:bg-stone-800 transition-colors"
        >
          Write a post
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <div className="flex items-end justify-between border-b border-stone-200 pb-6">
        <h1 className="text-4xl font-serif font-medium text-stone-900 tracking-tight">Your Posts</h1>
        <span className="text-stone-500 text-sm">{posts.length} {posts.length === 1 ? 'post' : 'posts'}</span>
      </div>
      
      <div className="grid gap-8">
        {posts.map((post, index) => (
          <motion.div 
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="group relative bg-white p-8 rounded-2xl shadow-sm border border-stone-100 hover:shadow-md transition-all"
          >
            <div className="flex justify-between items-start gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-sm text-stone-500 font-medium tracking-wide uppercase">
                    {formatDate(post.createdAt)}
                  </span>
                  {!post.published && (
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-medium">
                      Draft
                    </span>
                  )}
                </div>
                <Link to={`/post/${post.id}`} className="block group-hover:text-stone-600 transition-colors">
                  <h2 className="text-2xl font-serif font-medium text-stone-900 mb-3 leading-tight">
                    {post.title || 'Untitled Post'}
                  </h2>
                </Link>
                <p className="text-stone-600 leading-relaxed line-clamp-2 mb-6">
                  {post.excerpt || 'No excerpt available.'}
                </p>
                <div className="flex items-center gap-2">
                  {post.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-stone-100 text-stone-600 rounded-full text-xs font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Link 
                  to={`/edit/${post.id}`}
                  className="p-2 text-stone-400 hover:text-stone-900 hover:bg-stone-100 rounded-full transition-colors"
                  title="Edit post"
                >
                  <Edit3 className="w-5 h-5" />
                </Link>
                <button 
                  onClick={(e) => handleDelete(post.id, e)}
                  className="p-2 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                  title="Delete post"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <Link 
              to={`/post/${post.id}`}
              className="absolute bottom-8 right-8 flex items-center gap-1 text-sm font-medium text-stone-900 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0"
            >
              Read more <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
