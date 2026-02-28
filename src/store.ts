import { BlogPost } from './types';

const STORAGE_KEY = 'blogger_posts';

export const getPosts = (): BlogPost[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const savePosts = (posts: BlogPost[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
};

export const getPost = (id: string): BlogPost | undefined => {
  return getPosts().find(p => p.id === id);
};

export const savePost = (post: BlogPost) => {
  const posts = getPosts();
  const index = posts.findIndex(p => p.id === post.id);
  if (index >= 0) {
    posts[index] = post;
  } else {
    posts.push(post);
  }
  savePosts(posts);
};

export const deletePost = (id: string) => {
  const posts = getPosts().filter(p => p.id !== id);
  savePosts(posts);
};
