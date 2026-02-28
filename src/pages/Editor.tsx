import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getPost, savePost } from '../store';
import { BlogPost } from '../types';
import { generateId } from '../utils';
import { Save, Eye, ArrowLeft } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { motion } from 'motion/react';

export default function Editor() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [post, setPost] = useState<BlogPost>({
    id: '',
    title: '',
    content: '',
    excerpt: '',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    published: false,
    tags: [],
  });
  
  const [isPreview, setIsPreview] = useState(false);
  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    if (id) {
      const existingPost = getPost(id);
      if (existingPost) {
        setPost(existingPost);
      } else {
        navigate('/');
      }
    } else {
      setPost(prev => ({ ...prev, id: generateId() }));
    }
  }, [id, navigate]);

  const handleSave = (published: boolean) => {
    const updatedPost = {
      ...post,
      updatedAt: Date.now(),
      published,
      // Generate excerpt from content if empty
      excerpt: post.excerpt || post.content.substring(0, 150).replace(/[#*`_]/g, '') + '...'
    };
    savePost(updatedPost);
    navigate('/');
  };

  const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      if (!post.tags.includes(tagInput.trim())) {
        setPost({ ...post, tags: [...post.tags, tagInput.trim()] });
      }
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setPost({ ...post, tags: post.tags.filter(tag => tag !== tagToRemove) });
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto"
    >
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-stone-500 hover:text-stone-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
        
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsPreview(!isPreview)}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border border-stone-200 hover:bg-stone-50 transition-colors"
          >
            <Eye className="w-4 h-4" />
            <span>{isPreview ? 'Edit' : 'Preview'}</span>
          </button>
          
          <button
            onClick={() => handleSave(false)}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-stone-700 bg-stone-100 hover:bg-stone-200 transition-colors"
          >
            <Save className="w-4 h-4" />
            <span>Save Draft</span>
          </button>
          
          <button
            onClick={() => handleSave(true)}
            className="px-6 py-2 rounded-full text-sm font-medium text-white bg-stone-900 hover:bg-stone-800 transition-colors"
          >
            Publish
          </button>
        </div>
      </div>

      <div className="space-y-6">
        <input
          type="text"
          placeholder="Post Title"
          value={post.title}
          onChange={(e) => setPost({ ...post, title: e.target.value })}
          className="w-full text-4xl font-serif font-medium text-stone-900 placeholder:text-stone-300 bg-transparent border-none focus:outline-none focus:ring-0 p-0"
        />
        
        <div className="flex flex-wrap gap-2 items-center">
          {post.tags.map(tag => (
            <span key={tag} className="flex items-center gap-1 px-3 py-1 bg-stone-100 text-stone-600 rounded-full text-xs font-medium">
              {tag}
              <button 
                onClick={() => removeTag(tag)}
                className="hover:text-stone-900 focus:outline-none"
              >
                &times;
              </button>
            </span>
          ))}
          <input
            type="text"
            placeholder="Add a tag..."
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleAddTag}
            className="text-sm bg-transparent border-none focus:outline-none focus:ring-0 placeholder:text-stone-400 w-32"
          />
        </div>

        {isPreview ? (
          <div className="prose prose-stone prose-lg max-w-none min-h-[500px] py-4">
            <ReactMarkdown>{post.content || '*Nothing to preview yet.*'}</ReactMarkdown>
          </div>
        ) : (
          <textarea
            placeholder="Write your story here... (Markdown supported)"
            value={post.content}
            onChange={(e) => setPost({ ...post, content: e.target.value })}
            className="w-full min-h-[500px] text-lg text-stone-800 placeholder:text-stone-300 bg-transparent border-none focus:outline-none focus:ring-0 p-0 resize-none font-mono leading-relaxed"
          />
        )}
      </div>
    </motion.div>
  );
}
